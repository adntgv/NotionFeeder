import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'NotionFeeder — Form Builder for Notion',
  description:
    'Build beautiful forms that feed directly into your Notion databases. Drag & drop builder, instant sharing, zero coding.',
  keywords: ['notion', 'form builder', 'notion forms', 'notion integration', 'form to notion'],
  openGraph: {
    title: 'NotionFeeder — Form Builder for Notion',
    description: 'Build forms that feed directly into Notion databases.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
