'use client';

import { useState } from 'react';

interface NotionDatabase {
  id: string;
  title: string;
  icon: string | null;
  properties: Array<{
    id: string;
    name: string;
    type: string;
    options?: Array<{ name: string; color: string }>;
  }>;
}

interface NotionConnectProps {
  onDatabaseSelect: (database: NotionDatabase, accessToken: string) => void;
}

export function NotionConnect({ onDatabaseSelect }: NotionConnectProps) {
  const [accessToken, setAccessToken] = useState('');
  const [databases, setDatabases] = useState<NotionDatabase[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'token' | 'select'>('token');

  const fetchDatabases = async () => {
    if (!accessToken.trim()) {
      setError('Please enter your Notion integration token');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/notion/callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_token: accessToken }),
      });

      if (!res.ok) {
        throw new Error('Failed to fetch databases. Check your token.');
      }

      const data = await res.json();
      setDatabases(data.databases);
      setStep('select');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const connectOAuth = () => {
    window.location.href = '/api/notion/callback?action=oauth';
  };

  return (
    <div className="space-y-6">
      {step === 'token' && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-2">
              Connect to Notion
            </h3>
            <p className="text-notion-muted text-sm mb-6">
              Connect your Notion workspace to start building forms from your databases.
            </p>

            <div className="space-y-4">
              <button onClick={connectOAuth} className="btn-primary w-full flex items-center justify-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L18.298 2.24c-.42-.373-.886-.653-1.866-.56L3.293 2.99c-.466.046-.56.28-.373.466l1.539 1.052zm.793 3.313v13.748c0 .746.373 1.026 1.213.979l14.523-.84c.84-.046.932-.56.932-1.166V6.474c0-.606-.233-.933-.746-.886l-15.176.84c-.56.046-.746.326-.746.886v.207zm14.337.7c.093.42 0 .84-.42.886l-.7.14v10.155c-.606.327-1.166.513-1.632.513-.746 0-.932-.233-1.492-.933l-4.571-7.179v6.953l1.446.327s0 .84-1.166.84l-3.219.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.093-.42.14-1.026.793-1.073l3.453-.233 4.757 7.273V9.387l-1.213-.14c-.093-.513.28-.886.746-.933l3.219-.186h.012z" />
                </svg>
                Connect with Notion OAuth
              </button>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-notion-border" />
                <span className="text-notion-muted text-xs">or use integration token</span>
                <div className="flex-1 h-px bg-notion-border" />
              </div>

              <div>
                <label className="label">Integration Token</label>
                <input
                  type="password"
                  value={accessToken}
                  onChange={(e) => setAccessToken(e.target.value)}
                  placeholder="secret_..."
                  className="input-field"
                />
                <p className="text-notion-muted text-xs mt-1.5">
                  Create an integration at{' '}
                  <a
                    href="https://www.notion.so/my-integrations"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-notion-accent hover:underline"
                  >
                    notion.so/my-integrations
                  </a>
                </p>
              </div>

              <button
                onClick={fetchDatabases}
                disabled={loading}
                className="btn-secondary w-full"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Connecting...
                  </span>
                ) : (
                  'Fetch Databases'
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 text-red-400 text-sm">
              {error}
            </div>
          )}
        </div>
      )}

      {step === 'select' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Select a Database</h3>
            <button
              onClick={() => setStep('token')}
              className="text-notion-muted hover:text-white text-sm transition-colors"
            >
              ← Back
            </button>
          </div>

          {databases.length === 0 ? (
            <div className="card text-center py-10">
              <p className="text-notion-muted">
                No databases found. Make sure your integration has access to at least one database.
              </p>
            </div>
          ) : (
            <div className="grid gap-3">
              {databases.map((db) => (
                <button
                  key={db.id}
                  onClick={() => onDatabaseSelect(db, accessToken)}
                  className="card text-left hover:border-notion-accent/50 group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{db.icon || '📊'}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate group-hover:text-notion-accent transition-colors">
                        {db.title}
                      </p>
                      <p className="text-notion-muted text-xs mt-0.5">
                        {db.properties.length} properties
                      </p>
                    </div>
                    <svg className="w-5 h-5 text-notion-muted group-hover:text-notion-accent transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
