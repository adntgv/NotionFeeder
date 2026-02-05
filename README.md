# NotionFeeder 📝➡️📊

**Forms that feed directly into Notion.** Build beautiful forms from your Notion databases — every submission creates a new page automatically.

No Zapier. No code. No headaches.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## ✨ Features

- **🔗 Notion OAuth** — Connect your workspace in one click
- **🎨 Auto Form Builder** — Fields generated from database columns automatically
- **🖱️ Drag & Drop** — Reorder fields, toggle visibility, customize labels
- **📤 Share & Embed** — Public URL + iframe embed code for each form
- **⚡ Instant Submissions** — Creates Notion pages via the official API
- **📊 Dashboard** — Manage all forms, track submissions
- **🆓 Free Tier** — Create your first form without signing up

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- A Supabase project
- A Notion integration (for API access)

### Setup

```bash
# Clone
git clone https://github.com/yourusername/notionfeeder.git
cd notionfeeder

# Install dependencies
npm install

# Configure environment
cp .env.local.example .env.local
# Edit .env.local with your Supabase and Notion credentials

# Run database migration (in Supabase SQL editor)
# Copy contents of supabase/migrations/001_forms.sql

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see it in action.

### Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `NOTION_CLIENT_ID` | Notion OAuth app client ID |
| `NOTION_CLIENT_SECRET` | Notion OAuth app secret |
| `NOTION_REDIRECT_URI` | OAuth callback URL |
| `NEXT_PUBLIC_APP_URL` | Your app's public URL |

### Notion Setup

1. Go to [notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Create a new integration
3. Copy the integration token
4. Share your target database with the integration
5. (Optional) Set up OAuth for public use

## 🏗️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js 14 | Full-stack React framework |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Supabase | Auth + Database |
| @notionhq/client | Notion API SDK |

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout
│   ├── dashboard/            # Form management
│   ├── create/               # Form builder
│   ├── form/[id]/            # Public form
│   ├── auth/                 # Authentication
│   └── api/
│       ├── notion/callback/  # Notion OAuth
│       ├── forms/            # CRUD forms
│       └── submit/[id]/      # Form submissions
├── components/
│   ├── FormBuilder.tsx       # Drag & drop builder
│   ├── FormField.tsx         # Field renderer
│   ├── PublicForm.tsx        # Public form view
│   ├── NotionConnect.tsx     # Notion connection UI
│   ├── Header.tsx
│   └── Footer.tsx
└── lib/
    ├── supabase.ts           # Client-side Supabase
    ├── supabase-server.ts    # Server-side Supabase
    ├── notion.ts             # Notion API helpers
    ├── types.ts              # TypeScript types
    └── utils.ts              # Utility functions
```

## 🐳 Docker

```bash
docker build \
  --build-arg NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co \
  --build-arg NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key \
  --build-arg NEXT_PUBLIC_APP_URL=https://notionfeeder.com \
  --build-arg NOTION_CLIENT_ID=your-client-id \
  --build-arg NOTION_CLIENT_SECRET=your-secret \
  --build-arg NOTION_REDIRECT_URI=https://notionfeeder.com/api/notion/callback \
  -t notionfeeder .

docker run -p 3000:3000 notionfeeder
```

## 💰 Pricing

| | Free | Pro ($9/mo) |
|---|---|---|
| Forms | 1 | Unlimited |
| Submissions | 50/month | Unlimited |
| Field types | All | All |
| Custom branding | — | ✅ |
| Remove badge | — | ✅ |

## 📝 License

MIT — do whatever you want with it.

---

Built with ❤️ for the Notion community.
