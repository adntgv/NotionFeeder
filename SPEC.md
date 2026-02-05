# NotionFeeder — Product Specification

## Overview
**NotionFeeder** is a web application that lets users build forms from their Notion databases. Every form submission creates a new page in the connected Notion database — no Zapier, no code, no middleware.

## Target Users
- Notion power users who want to collect external data
- Small teams using Notion as their project management hub
- Freelancers collecting client intake forms
- Anyone who wants a simple form → Notion pipeline

## Core Features (MVP)

### 1. Notion Integration
- OAuth 2.0 flow to connect Notion workspace
- Direct integration token support as fallback
- List accessible databases from connected workspace
- Read database schema (properties/columns)

### 2. Auto Form Builder
- Select a Notion database → form fields auto-generated from columns
- Supported property types:
  - Title → Text input
  - Rich Text → Textarea
  - Number → Number input
  - Select → Dropdown
  - Multi-select → Checkbox group
  - Date → Date picker
  - Checkbox → Toggle
  - Email → Email input
  - URL → URL input
  - Phone → Phone input

### 3. Form Customization
- Drag & drop field reordering
- Toggle field visibility (show/hide)
- Mark fields as required
- Custom labels (override Notion property name)
- Field descriptions/help text
- Custom placeholder text
- Form title and description
- Success message customization

### 4. Form Sharing
- Unique public URL per form: `/form/{id}`
- Embed code (iframe) for external websites
- Forms work without authentication for respondents
- Responsive design for mobile submissions

### 5. Submissions
- Client-side validation (required fields, email format, URL format)
- Server-side validation before Notion API call
- Creates a new page in the linked Notion database
- Submission counter per form
- Error handling for Notion API failures

### 6. Dashboard
- List all created forms
- Submission count per form
- Toggle active/inactive status
- Delete forms
- Copy share link / embed code
- Creation date display

### 7. Anonymous Access
- First form can be created without signup
- Anonymous token stored in httpOnly cookie
- Magic link auth available for account creation

## Tech Stack
- **Frontend:** Next.js 14, TypeScript, Tailwind CSS
- **Database:** Supabase (PostgreSQL + Auth)
- **Notion SDK:** @notionhq/client
- **Styling:** Dark theme, Inter font

## Data Flow
```
User → NotionFeeder Form → API Route → Notion SDK → Notion Database (new page)
```

## Pricing
| Tier | Price | Forms | Submissions | Branding |
|------|-------|-------|-------------|----------|
| Free | $0/mo | 1 | 50/month | NotionFeeder badge |
| Pro  | $9/mo | Unlimited | Unlimited | Custom / removable |
