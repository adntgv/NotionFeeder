import { supabase } from '@/lib/supabase';
import { PublicForm } from '@/components/PublicForm';
import type { Form } from '@/lib/types';
import Link from 'next/link';

interface PageProps {
  params: { id: string };
}

async function getForm(id: string): Promise<Form | null> {
  const { data, error } = await supabase
    .from('forms')
    .select('*')
    .eq('id', id)
    .eq('is_active', true)
    .single();

  if (error || !data) return null;
  return data as Form;
}

export default async function PublicFormPage({ params }: PageProps) {
  const form = await getForm(params.id);

  if (!form) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <span className="text-5xl mb-4 block">🔍</span>
        <h1 className="text-2xl font-bold text-white mb-3">Form Not Found</h1>
        <p className="text-notion-muted mb-6">
          This form may have been deactivated or doesn&apos;t exist.
        </p>
        <Link href="/" className="btn-primary">
          Go Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <PublicForm form={form} />
    </div>
  );
}

export async function generateMetadata({ params }: PageProps) {
  const form = await getForm(params.id);
  return {
    title: form ? `${form.title} | NotionFeeder` : 'Form Not Found',
    description: form?.settings?.submit_text || 'Submit a response via NotionFeeder',
  };
}
