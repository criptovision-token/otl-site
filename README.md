# OrionTrustLabs

Corporate website for OrionTrustLabs, a startup developing blockchain security and protocol intelligence infrastructure.

The site is a Next.js application. It describes work that is in development. It does not present conceptual interfaces as a live production system, and it does not invent customers, metrics, people, or a street address.

## Stack

- Next.js (App Router) and TypeScript
- Tailwind CSS
- Framer Motion, used for the mobile menu
- Zod for validation
- Supabase for inquiry storage and private CV files
- MDX, via `next-mdx-remote`, for Insights

Typography is Geist for text and IBM Plex Mono for technical labels, indexes, and code. Both are self-hosted at build time through `next/font`.

## Requirements

- Node.js 20 or newer
- npm

## Install

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The site builds and the pages render without Supabase. Forms return a configuration error in development until the server credentials below are set, and a generic failure in production.

## Environment

Copy `.env.example` to `.env.local`. Do not commit `.env.local`.

| Variable | Where it runs | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical URL, sitemap, Open Graph. No trailing slash. |
| `SUPABASE_URL` | Server only | Supabase project URL. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only | Writes submissions. Bypasses row level security. |

Never prefix the service role key with `NEXT_PUBLIC_`. The browser bundle must not receive it. Route handlers import it through `lib/supabase/admin.ts`, which is marked `server-only`.

Public contact details live in `lib/site.ts`. `email` and `linkedin` are empty until a verified value exists. The footer and contact page hide them while they are empty. Do not add an address, registration number, or employee name that has not been confirmed.

## Database

1. Create a Supabase project. An EU region such as Frankfurt (`eu-central-1`) is a reasonable default. This repository does not assume a region has already been chosen.
2. In the SQL editor, run `supabase/migrations/0001_init.sql`.
3. Confirm the tables `contact_messages`, `partnership_inquiries`, and `job_applications`.
4. Confirm the private storage bucket `career-documents`. It is not public, and the migration does not add a public read policy.
5. Put the project URL and service role key in the server environment.

The migration enables row level security and grants nothing to `anon` or `authenticated`. Those roles cannot read or write the tables. Inserts happen only in server route handlers with the service role. Do not add a policy that allows the anon key to select these rows or the CV bucket.

CV uploads accept PDF, DOC, and DOCX up to 4 MB. The limit matches a typical serverless request body limit. The handler checks the extension and the file signature before upload. If the database insert fails, the uploaded object is removed.

## Forms

- `POST /api/contact`
- `POST /api/partnerships`
- `POST /api/careers`

Each handler checks the request origin, applies an in-memory rate limit (5 submissions per 10 minutes per network address and form), rejects a hidden honeypot field, and rejects submissions that arrive in under 1.5 seconds or after 12 hours. Inputs are validated with Zod and stripped of control characters and angle brackets before insert. The rate limit is per server instance. It is not a substitute for a shared limiter if you later run many instances under heavy abuse.

Personal information is not rendered back onto the website.

## Insights

Articles are MDX files in `content/insights`. Add a file with this front matter:

```md
---
title: "Title"
description: "One or two sentences."
category: "Engineering"
published: "2026-12-05"
author: "OrionTrustLabs Engineering"
related:
  - another-slug
---
```

Categories: Blockchain Infrastructure, Smart Contract Security, Protocol Intelligence, Engineering, Research, Company Updates.

Use `##` headings for the table of contents. Fenced code blocks are styled as illustrative examples. The components `Note` and `IngestionSketch` are available inside MDX. Do not publish fabricated announcements, customers, or research results. Company Updates is intentionally empty until a confirmed note exists.

Reading time is derived from the word count. The slug is the filename.

## Scripts

```bash
npm run dev
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Deployment

The project is set up for Vercel.

- Set `NEXT_PUBLIC_SITE_URL` to the production origin.
- Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as server environment variables. Mark the service role key sensitive.
- Apply the SQL migration before enabling the forms.
- Do not add analytics scripts unless you also add a consent mechanism. The cookie policy currently states that non-essential cookies are not used.

## Legal

`/privacy`, `/terms`, and `/cookies` are working drafts. They are marked for review by qualified counsel. Confirm the legal entity, registered office, processor agreements, retention periods, and governing-law venue before treating them as published policy.

## Design notes

The visual system uses a warm paper background, deep navy sections, and a muted steel-blue accent. The mark is a flat geometric reading of the company symbol, without glow. Sections are editorial and technical rather than a repeated card grid. Motion is limited to the mobile menu and a dashed data-flow line on architecture diagrams, and it is disabled under `prefers-reduced-motion`.
