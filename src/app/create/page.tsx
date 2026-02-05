'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { NotionConnect } from '@/components/NotionConnect';
import { FormBuilder } from '@/components/FormBuilder';
import type { FormField, FormSettings, NotionDatabase } from '@/lib/types';
import { v4 as uuid } from 'uuid';
import { getEmbedCode } from '@/lib/utils';

type Step = 'connect' | 'build' | 'done';

const NOTION_TYPE_MAP: Record<string, FormField['type']> = {
  title: 'title',
  rich_text: 'rich_text',
  number: 'number',
  select: 'select',
  multi_select: 'multi_select',
  date: 'date',
  checkbox: 'checkbox',
  email: 'email',
  url: 'url',
  phone_number: 'phone_number',
};

export default function CreateFormPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('connect');
  const [database, setDatabase] = useState<NotionDatabase | null>(null);
  const [accessToken, setAccessToken] = useState('');
  const [fields, setFields] = useState<FormField[]>([]);
  const [title, setTitle] = useState('');
  const [settings, setSettings] = useState<FormSettings>({
    submit_text: '',
    success_message: 'Thank you for your submission!',
    show_branding: true,
  });
  const [saving, setSaving] = useState(false);
  const [createdFormId, setCreatedFormId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleDatabaseSelect = (db: NotionDatabase, token: string) => {
    setDatabase(db);
    setAccessToken(token);
    setTitle(`${db.title} Form`);

    const generated: FormField[] = db.properties
      .filter((prop) => NOTION_TYPE_MAP[prop.type])
      .map((prop, index) => ({
        id: uuid(),
        notion_property: prop.name,
        notion_type: prop.type,
        label: prop.name,
        type: NOTION_TYPE_MAP[prop.type],
        required: prop.type === 'title',
        description: '',
        placeholder: `Enter ${prop.name.toLowerCase()}...`,
        options: prop.options?.map((o) => o.name),
        order: index,
        visible: true,
      }));

    setFields(generated);
    setStep('build');
  };

  const handleSave = async () => {
    if (!database) return;
    setSaving(true);
    setError('');

    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          notion_database_id: database.id,
          notion_access_token: accessToken,
          fields,
          settings,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({ error: 'Failed to create form' }));
        throw new Error(data.error || 'Failed to create form');
      }

      const form = await res.json();
      setCreatedFormId(form.id);
      setStep('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      {/* Progress */}
      <div className="flex items-center gap-3 mb-10">
        {['Connect', 'Build', 'Share'].map((label, i) => {
          const stepIndex = ['connect', 'build', 'done'].indexOf(step);
          const isActive = i <= stepIndex;
          return (
            <div key={label} className="flex items-center gap-3 flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-notion-accent text-white'
                    : 'bg-notion-surface text-notion-muted border border-notion-border'
                }`}
              >
                {i + 1}
              </div>
              <span className={`text-sm font-medium ${isActive ? 'text-white' : 'text-notion-muted'}`}>
                {label}
              </span>
              {i < 2 && (
                <div className={`flex-1 h-px ${i < stepIndex ? 'bg-notion-accent' : 'bg-notion-border'}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Step: Connect */}
      {step === 'connect' && (
        <NotionConnect onDatabaseSelect={handleDatabaseSelect} />
      )}

      {/* Step: Build */}
      {step === 'build' && (
        <div className="space-y-8">
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{database?.icon || '📊'}</span>
              <div>
                <h2 className="text-xl font-bold text-white">{database?.title}</h2>
                <p className="text-notion-muted text-sm">
                  {fields.length} fields auto-generated from database properties
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="label">Form Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="input-field"
                  placeholder="My awesome form"
                />
              </div>

              <div>
                <label className="label">Description (shown on form)</label>
                <input
                  type="text"
                  value={settings.submit_text || ''}
                  onChange={(e) => setSettings({ ...settings, submit_text: e.target.value })}
                  className="input-field"
                  placeholder="Please fill out this form..."
                />
              </div>

              <div>
                <label className="label">Success Message</label>
                <input
                  type="text"
                  value={settings.success_message || ''}
                  onChange={(e) => setSettings({ ...settings, success_message: e.target.value })}
                  className="input-field"
                  placeholder="Thank you for your submission!"
                />
              </div>
            </div>
          </div>

          <FormBuilder fields={fields} onFieldsChange={setFields} />

          {error && (
            <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 text-red-400 text-sm">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between pt-4">
            <button onClick={() => setStep('connect')} className="btn-secondary">
              ← Back
            </button>
            <button onClick={handleSave} disabled={saving || !title.trim()} className="btn-primary">
              {saving ? 'Creating...' : 'Create Form →'}
            </button>
          </div>
        </div>
      )}

      {/* Step: Done */}
      {step === 'done' && createdFormId && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h2 className="text-2xl font-bold text-white mb-3">Form Created! 🎉</h2>
          <p className="text-notion-muted mb-8">
            Your form is live and ready to collect responses.
          </p>

          <div className="max-w-xl mx-auto space-y-4">
            <div className="card">
              <label className="label">Public URL</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={`${typeof window !== 'undefined' ? window.location.origin : ''}/form/${createdFormId}`}
                  className="input-field flex-1"
                />
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(
                      `${window.location.origin}/form/${createdFormId}`
                    );
                  }}
                  className="btn-secondary !px-4"
                >
                  Copy
                </button>
              </div>
            </div>

            <div className="card">
              <label className="label">Embed Code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={getEmbedCode(createdFormId)}
                  className="input-field flex-1 text-xs"
                />
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(getEmbedCode(createdFormId));
                  }}
                  className="btn-secondary !px-4"
                >
                  Copy
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 pt-4">
              <a
                href={`/form/${createdFormId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Preview Form
              </a>
              <button onClick={() => router.push('/dashboard')} className="btn-secondary">
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
