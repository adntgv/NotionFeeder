import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getNotionClient, buildNotionProperties } from '@/lib/notion';
import type { Form, SubmissionData } from '@/lib/types';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // 1. Fetch the form
    const { data: formData, error: formError } = await supabase
      .from('forms')
      .select('*')
      .eq('id', params.id)
      .eq('is_active', true)
      .single();

    if (formError || !formData) {
      return NextResponse.json(
        { error: 'Form not found or is inactive' },
        { status: 404 }
      );
    }

    const form = formData as Form;

    if (!form.notion_access_token) {
      return NextResponse.json(
        { error: 'Form is not connected to Notion' },
        { status: 400 }
      );
    }

    // 2. Parse submission data
    const submissionData: SubmissionData = await request.json();

    // 3. Validate required fields
    const visibleFields = form.fields.filter((f) => f.visible);
    for (const field of visibleFields) {
      if (field.required) {
        const val = submissionData[field.id];
        if (val === undefined || val === '' || val === null) {
          return NextResponse.json(
            { error: `${field.label} is required` },
            { status: 400 }
          );
        }
        if (Array.isArray(val) && val.length === 0) {
          return NextResponse.json(
            { error: `${field.label} is required` },
            { status: 400 }
          );
        }
      }
    }

    // 4. Build Notion properties and create page
    const notion = getNotionClient(form.notion_access_token);
    const properties = buildNotionProperties(visibleFields, submissionData);

    await notion.pages.create({
      parent: { database_id: form.notion_database_id },
      properties: properties as Parameters<typeof notion.pages.create>[0]['properties'],
    });

    // 5. Increment submission count
    await supabase
      .from('forms')
      .update({
        submission_count: (form.submission_count || 0) + 1,
        updated_at: new Date().toISOString(),
      })
      .eq('id', params.id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Submission error:', error);

    // Check for Notion API errors
    if (error instanceof Error && error.message.includes('API')) {
      return NextResponse.json(
        { error: 'Failed to submit to Notion. The database might have been moved or deleted.' },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to submit form' },
      { status: 500 }
    );
  }
}
