import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// GET: Get a single form
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { data, error } = await supabase
    .from('forms')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: 'Form not found' }, { status: 404 });
  }

  const { notion_access_token, ...safeForm } = data;
  return NextResponse.json(safeForm);
}

// PATCH: Update a form
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    // Only allow updating specific fields
    const allowedUpdates: Record<string, unknown> = {};
    const allowedKeys = ['title', 'fields', 'settings', 'is_active'];

    for (const key of allowedKeys) {
      if (body[key] !== undefined) {
        allowedUpdates[key] = body[key];
      }
    }

    if (Object.keys(allowedUpdates).length === 0) {
      return NextResponse.json({ error: 'No valid fields to update' }, { status: 400 });
    }

    allowedUpdates.updated_at = new Date().toISOString();

    const { data, error } = await supabase
      .from('forms')
      .update(allowedUpdates)
      .eq('id', params.id)
      .select()
      .single();

    if (error || !data) {
      return NextResponse.json({ error: 'Failed to update form' }, { status: 500 });
    }

    const { notion_access_token, ...safeForm } = data;
    return NextResponse.json(safeForm);
  } catch (error) {
    console.error('Error updating form:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE: Delete a form
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { error } = await supabase
    .from('forms')
    .delete()
    .eq('id', params.id);

  if (error) {
    return NextResponse.json({ error: 'Failed to delete form' }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
