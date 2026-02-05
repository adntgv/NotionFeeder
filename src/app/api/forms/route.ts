import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { generateAnonymousToken } from '@/lib/utils';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// GET: List forms
export async function GET(request: NextRequest) {
  const anonymousToken = request.cookies.get('nf_anonymous_token')?.value;

  const { data, error } = await supabase
    .from('forms')
    .select('*')
    .or(`anonymous_token.eq.${anonymousToken || 'none'},user_id.is.null`)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching forms:', error);
    return NextResponse.json([], { status: 200 });
  }

  // Strip sensitive data
  const safeForms = (data || []).map(({ notion_access_token, ...form }) => form);
  return NextResponse.json(safeForms);
}

// POST: Create a new form
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, notion_database_id, notion_access_token, fields, settings } = body;

    if (!title || !notion_database_id || !fields) {
      return NextResponse.json(
        { error: 'Missing required fields: title, notion_database_id, fields' },
        { status: 400 }
      );
    }

    // Generate anonymous token for non-authenticated users
    let anonymousToken = request.cookies.get('nf_anonymous_token')?.value;
    if (!anonymousToken) {
      anonymousToken = generateAnonymousToken();
    }

    const { data, error } = await supabase
      .from('forms')
      .insert({
        title,
        notion_database_id,
        notion_access_token: notion_access_token || null,
        fields,
        settings: settings || {},
        anonymous_token: anonymousToken,
        is_active: true,
        submission_count: 0,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating form:', error);
      return NextResponse.json({ error: 'Failed to create form' }, { status: 500 });
    }

    const { notion_access_token: _token, ...safeForm } = data;

    const response = NextResponse.json(safeForm, { status: 201 });

    // Set anonymous token cookie
    response.cookies.set('nf_anonymous_token', anonymousToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 365, // 1 year
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Error creating form:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
