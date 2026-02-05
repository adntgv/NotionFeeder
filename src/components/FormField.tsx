'use client';

import { FormField as FormFieldType } from '@/lib/types';

interface FormFieldProps {
  field: FormFieldType;
  value: string | string[] | number | boolean;
  onChange: (value: string | string[] | number | boolean) => void;
  error?: string;
}

export function FormFieldInput({ field, value, onChange, error }: FormFieldProps) {
  const renderInput = () => {
    switch (field.type) {
      case 'text':
      case 'title':
      case 'rich_text':
      case 'email':
      case 'url':
      case 'phone_number':
        return (
          <input
            type={field.type === 'email' ? 'email' : field.type === 'url' ? 'url' : 'text'}
            value={String(value || '')}
            onChange={(e) => onChange(e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
            className="input-field"
          />
        );

      case 'number':
        return (
          <input
            type="number"
            value={value === '' || value === undefined ? '' : Number(value)}
            onChange={(e) => onChange(e.target.value ? Number(e.target.value) : '')}
            placeholder={field.placeholder}
            required={field.required}
            className="input-field"
          />
        );

      case 'select':
        return (
          <select
            value={String(value || '')}
            onChange={(e) => onChange(e.target.value)}
            required={field.required}
            className="input-field"
          >
            <option value="">Select an option...</option>
            {field.options?.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );

      case 'multi_select':
        return (
          <div className="space-y-2">
            {field.options?.map((opt) => {
              const selected = Array.isArray(value) ? value.includes(opt) : false;
              return (
                <label
                  key={opt}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                    selected
                      ? 'border-notion-accent bg-notion-accent/10 text-white'
                      : 'border-notion-border bg-notion-surface text-notion-muted hover:border-notion-muted/50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => {
                      const current = Array.isArray(value) ? value : [];
                      const next = selected
                        ? current.filter((v) => v !== opt)
                        : [...current, opt];
                      onChange(next);
                    }}
                    className="sr-only"
                  />
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center ${
                      selected ? 'bg-notion-accent border-notion-accent' : 'border-notion-border'
                    }`}
                  >
                    {selected && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm">{opt}</span>
                </label>
              );
            })}
          </div>
        );

      case 'date':
        return (
          <input
            type="date"
            value={String(value || '')}
            onChange={(e) => onChange(e.target.value)}
            required={field.required}
            className="input-field"
          />
        );

      case 'checkbox':
        return (
          <label className="flex items-center gap-3 cursor-pointer group">
            <div
              className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                value ? 'bg-notion-accent border-notion-accent' : 'border-notion-border group-hover:border-notion-muted'
              }`}
              onClick={() => onChange(!value)}
            >
              {value && (
                <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
              {field.label}
            </span>
          </label>
        );

      default:
        return (
          <input
            type="text"
            value={String(value || '')}
            onChange={(e) => onChange(e.target.value)}
            placeholder={field.placeholder}
            className="input-field"
          />
        );
    }
  };

  return (
    <div className="space-y-1.5">
      {field.type !== 'checkbox' && (
        <label className="label">
          {field.label}
          {field.required && <span className="text-red-400 ml-1">*</span>}
        </label>
      )}
      {field.description && (
        <p className="text-notion-muted text-xs mb-2">{field.description}</p>
      )}
      {renderInput()}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}
