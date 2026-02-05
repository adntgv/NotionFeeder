import { NextRequest, NextResponse } from 'next/server';
import { exchangeCodeForToken, listDatabases, getNotionOAuthUrl } from '@/lib/notion';

// GET: Redirect to Notion OAuth or handle callback
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const action = searchParams.get('action');
  const code = searchParams.get('code');

  // Redirect to Notion OAuth
  if (action === 'oauth') {
    return NextResponse.redirect(getNotionOAuthUrl());
  }

  // Handle OAuth callback from Notion
  if (code) {
    try {
      const tokenData = await exchangeCodeForToken(code);
      const databases = await listDatabases(tokenData.access_token);

      // Store token in session/cookie and redirect to create page
      const url = new URL('/create', request.url);
      url.searchParams.set('token', tokenData.access_token);
      url.searchParams.set('workspace', tokenData.workspace_name);

      return NextResponse.redirect(url);
    } catch (error) {
      console.error('Notion OAuth error:', error);
      const url = new URL('/create', request.url);
      url.searchParams.set('error', 'oauth_failed');
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.json({ error: 'Missing code or action' }, { status: 400 });
}

// POST: Fetch databases using integration token
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { access_token } = body;

    if (!access_token) {
      return NextResponse.json({ error: 'Missing access token' }, { status: 400 });
    }

    const databases = await listDatabases(access_token);
    return NextResponse.json({ databases });
  } catch (error) {
    console.error('Notion API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch databases. Please check your token.' },
      { status: 500 }
    );
  }
}
