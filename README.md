# Michael A. Hildebrand — Portfolio

Personal portfolio website for Michael A. Hildebrand — Tech Recruiter, App Developer & Strength Coach.

## Quick Start

### Prerequisites
- Node.js 18+
- A Supabase account (for contact form)

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Then fill in your Supabase credentials in .env

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Build for Production

```bash
npm run build
npm run preview  # Preview the production build locally
```

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run this SQL in the Supabase SQL editor:

```sql
create table contacts (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz default now()
);

-- Enable RLS and allow inserts
alter table contacts enable row level security;
create policy "Allow public inserts" on contacts for insert with check (true);
```

3. Copy your project URL and anon key to `.env`

## Deploying to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Click Deploy

The `vercel.json` file handles SPA routing automatically.

## Customization

- **Headshot**: Replace placeholder in `src/components/Hero.tsx` and `src/components/About.tsx`
- **Social links**: Update LinkedIn/GitHub URLs in `Hero.tsx` and `Contact.tsx`
- **Apps**: Edit the `apps` array in `src/components/Apps.tsx`
- **Colors**: Tailwind config in `tailwind.config.js`

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Supabase
- React Type Animation
- Vercel
