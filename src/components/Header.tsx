'use client';

import Link from 'next/link';
import { useState } from 'react';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-notion-border bg-notion-bg/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-notion-accent rounded-lg flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform">
              N
            </div>
            <span className="text-lg font-bold text-white">
              Notion<span className="text-notion-accent">Feeder</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/dashboard"
              className="text-notion-muted hover:text-white transition-colors text-sm font-medium"
            >
              Dashboard
            </Link>
            <Link
              href="/create"
              className="btn-primary text-sm !py-2 !px-4"
            >
              Create Form
            </Link>
          </nav>

          <button
            className="md:hidden text-notion-muted hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-notion-border">
            <Link
              href="/dashboard"
              className="block py-2 text-notion-muted hover:text-white transition-colors text-sm"
              onClick={() => setMobileOpen(false)}
            >
              Dashboard
            </Link>
            <Link
              href="/create"
              className="block py-2 text-notion-accent hover:text-blue-400 transition-colors text-sm font-medium"
              onClick={() => setMobileOpen(false)}
            >
              Create Form
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
