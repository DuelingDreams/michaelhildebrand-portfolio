# Michael Hildebrand Portfolio — Project Summary

## Overview
Personal portfolio website for Michael A. Hildebrand — Tech Recruiter, App Developer, and Strength & Conditioning Coach.

## Tech Stack
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion (scroll-triggered fade-ins, typewriter effect)
- **Database**: Supabase (contact form submissions)
- **Deployment**: Vercel (SPA routing configured)

## Project Structure
```
src/
├── components/
│   ├── Navbar.tsx        # Sticky nav, mobile hamburger menu
│   ├── Hero.tsx          # Full-viewport hero with particle canvas + typewriter
│   ├── About.tsx         # Bio, stats badges, skill tags
│   ├── Apps.tsx          # App showcase cards (SupSync, SilverFit + 2 placeholders)
│   ├── Recruiting.tsx    # Recruiting section with stats + TalentPatriot link
│   ├── TechStack.tsx     # Tech badge grid
│   ├── Contact.tsx       # Contact form → Supabase + social links
│   └── Footer.tsx        # Simple footer
├── hooks/
│   └── useInView.ts      # IntersectionObserver hook for scroll animations
├── lib/
│   └── supabase.ts       # Supabase client initialization
├── App.tsx               # Root component with BrowserRouter
├── main.tsx              # React entry point
└── index.css             # Tailwind directives + custom utility classes
```

## Environment Variables
Create a `.env` file (never commit this):
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Supabase Setup
Create a `contacts` table in your Supabase project:
```sql
create table contacts (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz default now()
);
```

## Customization Checklist
- [ ] Replace headshot placeholder in `Hero.tsx` and `About.tsx` with real photo
- [ ] Update LinkedIn URL in `Hero.tsx` and `Contact.tsx`
- [ ] Update GitHub URL in `Contact.tsx`
- [ ] Set up Supabase project and add `.env` credentials
- [ ] Verify SupSync and SilverFit app URLs are correct

## Design System
- **Background**: `#0a0f1e` (deep navy)
- **Surface**: `#0d1530` with glass morphism overlays
- **Accent**: `#3b82f6` (electric blue), `#06b6d4` (cyan)
- **Gradient text**: blue-400 → cyan-400
- **Font**: Plus Jakarta Sans (Google Fonts)

## Deployment
1. Push to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy — `vercel.json` handles SPA routing automatically
