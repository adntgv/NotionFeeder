'use client';

import { useState } from 'react';
import type { Form, SubmissionData } from '@/lib/types';
import { FormFieldInput } from './FormField';

interface PublicFormProps {
  form: Form;
}

export function PublicForm({ form }: PublicFormProps) {
  const [values, setValues] = useState<SubmissionData>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const visibleFields = form.fields
    .filter((f) => f.visible)
    .sort((a, b) => a.order - b.order);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    for (const field of visibleFields) {
      if (field.required) {
        const val = values[field.id];
        if (val === undefined || val === '' || val === null) {
          newErrors[field.id] = `${field.label} is required`;
        }
        if (Array.isArray(val) && val.length === 0) {
          newErrors[field.id] = `${field.label} is required`;
        }
      }

      if (field.type === 'email' && values[field.id]) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(String(values[field.id]))) {
          newErrors[field.id] = 'Invalid email address';
        }
      }

      if (field.type === 'url' && values[field.id]) {
        try {
          new URL(String(values[field.id]));
        } catch {
          newErrors[field.id] = 'Invalid URL';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!validate()) return;

    setSubmitting(true);

    try {
      const res = await fetch(`/api/submit/${form.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({ error: 'Submission failed' }));
        throw new Error(data.error || 'Submission failed');
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto text-center py-16">
        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-white mb-3">
          {form.settings.success_message || 'Thank you!'}
        </h2>
        <p className="text-notion-muted">
          Your response has been recorded successfully.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setValues({});
          }}
          className="btn-secondary mt-6"
        >
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">{form.title}</h1>
        {form.settings.submit_text && (
          <p className="text-notion-muted mt-2">{form.settings.submit_text}</p>
        )}
      </div>

      {visibleFields.map((field) => (
        <FormFieldInput
          key={field.id}
          field={field}
          value={values[field.id] ?? (field.type === 'checkbox' ? false : field.type === 'multi_select' ? [] : '')}
          onChange={(val) => {
            setValues((prev) => ({ ...prev, [field.id]: val }));
            if (errors[field.id]) {
              setErrors((prev) => {
                const next = { ...prev };
                delete next[field.id];
                return next;
              });
            }
          }}
          error={errors[field.id]}
        />
      ))}

      {submitError && (
        <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 text-red-400 text-sm">
          {submitError}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full"
      >
        {submitting ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Submitting...
          </span>
        ) : (
          'Submit'
        )}
      </button>

      {form.settings.show_branding !== false && (
        <p className="text-center text-notion-muted text-xs mt-8">
          Powered by{' '}
          <a href="/" className="text-notion-accent hover:underline">
            NotionFeeder
          </a>
        </p>
      )}
    </form>
  );
}
