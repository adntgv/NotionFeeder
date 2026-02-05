import Link from 'next/link';

const FEATURES = [
  {
    icon: '🔗',
    title: 'Connect Notion',
    description: 'Link your Notion workspace with one click via OAuth. Pick any database to build a form from.',
  },
  {
    icon: '🎨',
    title: 'Drag & Drop Builder',
    description: 'Auto-generates form fields from your database columns. Reorder, customize, and style them.',
  },
  {
    icon: '📤',
    title: 'Share & Embed',
    description: 'Get a unique public URL or embed code. Share with anyone — no Notion account needed.',
  },
  {
    icon: '⚡',
    title: 'Instant Submissions',
    description: 'Every form response creates a new page in your Notion database automatically.',
  },
];

const STEPS = [
  { step: '1', title: 'Connect your Notion workspace', description: 'Authorize NotionFeeder to access your databases' },
  { step: '2', title: 'Pick a database', description: 'Select which database should receive form submissions' },
  { step: '3', title: 'Customize your form', description: 'Drag fields, set required, add descriptions' },
  { step: '4', title: 'Share & collect', description: 'Share the link or embed the form on your site' },
];

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-notion-accent/5 to-transparent" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-32 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-notion-accent/10 border border-notion-accent/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 bg-notion-accent rounded-full animate-pulse" />
              <span className="text-notion-accent text-sm font-medium">Now in beta</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
              Forms that feed{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-notion-accent to-blue-400">
                directly into Notion
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-notion-muted mb-10 leading-relaxed max-w-2xl mx-auto">
              Build beautiful forms from your Notion databases. Every submission creates a
              new page — no Zapier, no code, no headaches.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/create" className="btn-primary text-base px-8 py-4">
                Build Your First Form — Free
              </Link>
              <Link href="/dashboard" className="btn-secondary text-base">
                View Dashboard
              </Link>
            </div>

            <p className="text-notion-muted text-sm mt-6">
              No signup required for your first form • 50 free submissions/month
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Everything you need, nothing you don&apos;t
          </h2>
          <p className="text-notion-muted text-lg max-w-2xl mx-auto">
            NotionFeeder bridges the gap between your Notion workspace and the outside world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="card group">
              <span className="text-3xl mb-4 block">{feature.icon}</span>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-notion-accent transition-colors">
                {feature.title}
              </h3>
              <p className="text-notion-muted text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-notion-card/50 border-y border-notion-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Up and running in 2 minutes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((s) => (
              <div key={s.step} className="text-center">
                <div className="w-12 h-12 bg-notion-accent/10 border border-notion-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-notion-accent font-bold">{s.step}</span>
                </div>
                <h3 className="text-white font-semibold mb-2">{s.title}</h3>
                <p className="text-notion-muted text-sm">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Simple pricing
          </h2>
          <p className="text-notion-muted text-lg">Start free, upgrade when you need more.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <div className="card">
            <h3 className="text-xl font-bold text-white mb-2">Free</h3>
            <p className="text-3xl font-extrabold text-white mb-1">
              $0<span className="text-notion-muted text-base font-normal">/month</span>
            </p>
            <p className="text-notion-muted text-sm mb-6">Perfect for trying it out</p>
            <ul className="space-y-3 text-sm text-gray-300 mb-8">
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span> 1 form
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span> 50 submissions/month
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span> All field types
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span> Public URL + embed
              </li>
            </ul>
            <Link href="/create" className="btn-secondary w-full text-center block">
              Get Started
            </Link>
          </div>

          <div className="card border-notion-accent/50 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-notion-accent text-white text-xs font-bold px-3 py-1 rounded-full">
              POPULAR
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
            <p className="text-3xl font-extrabold text-white mb-1">
              $9<span className="text-notion-muted text-base font-normal">/month</span>
            </p>
            <p className="text-notion-muted text-sm mb-6">For teams and power users</p>
            <ul className="space-y-3 text-sm text-gray-300 mb-8">
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span> Unlimited forms
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span> Unlimited submissions
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span> Custom branding
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span> Remove NotionFeeder badge
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span> Priority support
              </li>
            </ul>
            <Link href="/create" className="btn-primary w-full text-center block">
              Start Pro Trial
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-b from-notion-bg to-notion-accent/5 border-t border-notion-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to feed your Notion?
          </h2>
          <p className="text-notion-muted text-lg mb-8">
            Build your first form in under 2 minutes. No signup required.
          </p>
          <Link href="/create" className="btn-primary text-base px-8 py-4">
            Build a Form Now →
          </Link>
        </div>
      </section>
    </div>
  );
}
