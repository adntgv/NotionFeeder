import { v4 as uuid } from 'uuid';

export function generateAnonymousToken(): string {
  return `anon_${uuid().replace(/-/g, '')}`;
}

export function classNames(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function getBaseUrl(): string {
  if (typeof window !== 'undefined') return '';
  if (process.env.NEXT_PUBLIC_APP_URL) return process.env.NEXT_PUBLIC_APP_URL;
  return 'http://localhost:3000';
}

export function getEmbedCode(formId: string): string {
  const url = `${process.env.NEXT_PUBLIC_APP_URL || 'https://notionfeeder.com'}/form/${formId}`;
  return `<iframe src="${url}" width="100%" height="700" frameborder="0" style="border: none; border-radius: 12px;"></iframe>`;
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatNumber(num: number): string {
  if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
  return num.toString();
}
