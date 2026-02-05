'use client';

import { useState, useRef, useCallback } from 'react';
import type { FormField } from '@/lib/types';

interface FormBuilderProps {
  fields: FormField[];
  onFieldsChange: (fields: FormField[]) => void;
}

const FIELD_TYPE_ICONS: Record<string, string> = {
  title: 'Aa',
  rich_text: '¶',
  text: 'T',
  number: '#',
  select: '▾',
  multi_select: '☰',
  date: '📅',
  checkbox: '☑',
  email: '@',
  url: '🔗',
  phone_number: '📞',
};

export function FormBuilder({ fields, onFieldsChange }: FormBuilderProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [editingField, setEditingField] = useState<string | null>(null);
  const dragCounter = useRef(0);

  const updateField = useCallback(
    (fieldId: string, updates: Partial<FormField>) => {
      onFieldsChange(
        fields.map((f) => (f.id === fieldId ? { ...f, ...updates } : f))
      );
    },
    [fields, onFieldsChange]
  );

  const handleDragStart = (index: number) => {
    setDragIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === index) return;
    setDragOverIndex(index);
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    dragCounter.current++;
  };

  const handleDragLeave = () => {
    dragCounter.current--;
    if (dragCounter.current === 0) {
      setDragOverIndex(null);
    }
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === dropIndex) return;

    const updated = [...fields];
    const [dragged] = updated.splice(dragIndex, 1);
    updated.splice(dropIndex, 0, dragged);

    const reordered = updated.map((f, i) => ({ ...f, order: i }));
    onFieldsChange(reordered);

    setDragIndex(null);
    setDragOverIndex(null);
    dragCounter.current = 0;
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setDragOverIndex(null);
    dragCounter.current = 0;
  };

  const sortedFields = [...fields].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Form Fields</h3>
        <p className="text-notion-muted text-xs">Drag to reorder • Click to edit</p>
      </div>

      {sortedFields.map((field, index) => {
        const isEditing = editingField === field.id;
        const isDragging = dragIndex === index;
        const isDragOver = dragOverIndex === index;

        return (
          <div
            key={field.id}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, index)}
            onDragEnd={handleDragEnd}
            className={`rounded-xl border p-4 transition-all cursor-move ${
              isDragging
                ? 'opacity-50 scale-[0.98] border-notion-border bg-notion-surface'
                : isDragOver
                ? 'border-notion-accent border-dashed bg-notion-accent/5'
                : field.visible
                ? 'border-notion-border bg-notion-card hover:border-notion-muted/40'
                : 'border-notion-border/50 bg-notion-surface/50 opacity-60'
            }`}
          >
            <div className="flex items-center gap-3">
              {/* Drag handle */}
              <div className="text-notion-muted hover:text-white transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="9" cy="6" r="1.5" />
                  <circle cx="15" cy="6" r="1.5" />
                  <circle cx="9" cy="12" r="1.5" />
                  <circle cx="15" cy="12" r="1.5" />
                  <circle cx="9" cy="18" r="1.5" />
                  <circle cx="15" cy="18" r="1.5" />
                </svg>
              </div>

              {/* Type icon */}
              <span className="w-8 h-8 bg-notion-surface rounded-lg flex items-center justify-center text-sm text-notion-muted border border-notion-border">
                {FIELD_TYPE_ICONS[field.type] || '?'}
              </span>

              {/* Field info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-white font-medium text-sm truncate">
                    {field.label}
                  </span>
                  {field.required && (
                    <span className="text-red-400 text-xs font-medium">Required</span>
                  )}
                </div>
                <span className="text-notion-muted text-xs">
                  {field.notion_type} → {field.type}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    updateField(field.id, { visible: !field.visible });
                  }}
                  className={`p-1.5 rounded-lg transition-colors ${
                    field.visible
                      ? 'text-notion-muted hover:text-white'
                      : 'text-red-400 hover:text-red-300'
                  }`}
                  title={field.visible ? 'Hide field' : 'Show field'}
                >
                  {field.visible ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  )}
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingField(isEditing ? null : field.id);
                  }}
                  className={`p-1.5 rounded-lg transition-colors ${
                    isEditing
                      ? 'text-notion-accent bg-notion-accent/10'
                      : 'text-notion-muted hover:text-white'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Edit panel */}
            {isEditing && (
              <div className="mt-4 pt-4 border-t border-notion-border space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Label</label>
                    <input
                      type="text"
                      value={field.label}
                      onChange={(e) => updateField(field.id, { label: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label">Placeholder</label>
                    <input
                      type="text"
                      value={field.placeholder}
                      onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                      className="input-field"
                    />
                  </div>
                </div>
                <div>
                  <label className="label">Description</label>
                  <input
                    type="text"
                    value={field.description}
                    onChange={(e) => updateField(field.id, { description: e.target.value })}
                    placeholder="Optional help text..."
                    className="input-field"
                  />
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={field.required}
                    onChange={(e) => updateField(field.id, { required: e.target.checked })}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                      field.required ? 'bg-notion-accent border-notion-accent' : 'border-notion-border'
                    }`}
                  >
                    {field.required && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm text-gray-300">Required field</span>
                </label>
              </div>
            )}
          </div>
        );
      })}

      {sortedFields.length === 0 && (
        <div className="text-center py-12 text-notion-muted">
          <p>No fields to display. Select a Notion database to get started.</p>
        </div>
      )}
    </div>
  );
}
