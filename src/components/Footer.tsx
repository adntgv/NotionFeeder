import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-notion-border bg-notion-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 bg-notion-accent rounded-lg flex items-center justify-center text-white font-bold text-xs">
                N
              </div>
              <span className="text-base font-bold text-white">
                Notion<span className="text-notion-accent">Feeder</span>
              </span>
            </div>
            <p className="text-notion-muted text-sm leading-relaxed">
              Build beautiful forms that feed directly into your Notion databases.
              No code required.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Product</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/create" className="text-notion-muted hover:text-white text-sm transition-colors">
                  Create Form
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-notion-muted hover:text-white text-sm transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Pricing</h4>
            <ul className="space-y-2 text-sm text-notion-muted">
              <li>Free: 1 form, 50 submissions/mo</li>
              <li>Pro: $9/mo — unlimited everything</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-notion-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-notion-muted text-xs">
            © {new Date().getFullYear()} NotionFeeder. All rights reserved.
          </p>
          <p className="text-notion-muted text-xs">
            Not affiliated with Notion Labs, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
