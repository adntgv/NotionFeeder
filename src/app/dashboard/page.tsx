'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import type { Form } from '@/lib/types';
import { formatDate, formatNumber, getEmbedCode } from '@/lib/utils';

export default function DashboardPage() {
  const [forms, setForms] = useState<Form[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      const res = await fetch('/api/forms');
      if (!res.ok) throw new Error('Failed to load forms');
      const data = await res.json();
      setForms(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load forms');
    } finally {
      setLoading(false);
    }
  };

  const toggleForm = async (formId: string, isActive: boolean) => {
    try {
      const res = await fetch(`/api/forms/${formId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_active: !isActive }),
      });
      if (!res.ok) throw new Error('Failed to update form');
      setForms((prev) =>
        prev.map((f) => (f.id === formId ? { ...f, is_active: !isActive } : f))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const deleteForm = async (formId: string) => {
    if (!confirm('Are you sure you want to delete this form?')) return;
    try {
      const res = await fetch(`/api/forms/${formId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete form');
      setForms((prev) => prev.filter((f) => f.id !== formId));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 bg-notion-surface rounded" />
          <div className="grid gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-notion-card border border-notion-border rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Your Forms</h1>
          <p className="text-notion-muted text-sm mt-1">
            {forms.length} form{forms.length !== 1 ? 's' : ''} created
          </p>
        </div>
        <Link href="/create" className="btn-primary">
          + New Form
        </Link>
      </div>

      {error && (
        <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 text-red-400 text-sm mb-6">
          {error}
        </div>
      )}

      {forms.length === 0 ? (
        <div className="card text-center py-16">
          <span className="text-5xl mb-4 block">📝</span>
          <h3 className="text-xl font-semibold text-white mb-2">No forms yet</h3>
          <p className="text-notion-muted mb-6">
            Create your first form to start collecting responses in Notion.
          </p>
          <Link href="/create" className="btn-primary inline-block">
            Create Your First Form
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {forms.map((form) => (
            <div key={form.id} className="card group">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-white truncate">
                      {form.title}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        form.is_active
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {form.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-notion-muted">
                    <span>{form.fields.filter((f) => f.visible).length} fields</span>
                    <span>·</span>
                    <span>{formatNumber(form.submission_count)} submissions</span>
                    <span>·</span>
                    <span>Created {formatDate(form.created_at)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href={`/form/${form.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-notion-muted hover:text-white rounded-lg hover:bg-notion-surface transition-colors"
                    title="Preview"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(
                        `${window.location.origin}/form/${form.id}`
                      );
                    }}
                    className="p-2 text-notion-muted hover:text-white rounded-lg hover:bg-notion-surface transition-colors"
                    title="Copy link"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(getEmbedCode(form.id));
                    }}
                    className="p-2 text-notion-muted hover:text-white rounded-lg hover:bg-notion-surface transition-colors"
                    title="Copy embed code"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </button>

                  <button
                    onClick={() => toggleForm(form.id, form.is_active)}
                    className={`p-2 rounded-lg hover:bg-notion-surface transition-colors ${
                      form.is_active ? 'text-green-400 hover:text-green-300' : 'text-red-400 hover:text-red-300'
                    }`}
                    title={form.is_active ? 'Deactivate' : 'Activate'}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                    </svg>
                  </button>

                  <button
                    onClick={() => deleteForm(form.id)}
                    className="p-2 text-notion-muted hover:text-red-400 rounded-lg hover:bg-notion-surface transition-colors"
                    title="Delete"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
