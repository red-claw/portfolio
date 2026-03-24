# SPEC.md — greghayes.com Portfolio

**Status:** Ready for development  
**Last updated:** 2026-03-24  
**Author:** Scout  
**Primary domain:** greghayes.com  

---

## What We're Building

A personal portfolio site for Greg Hayes. Polished, dark, modern — think Squarespace-level craft but fully custom. Subtle animations, sharp typography, no fluff.

Replaces / supersedes the old greghay.es scope (RED-116–122).

---

## Tech Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 15 App Router | Matches existing Greg apps |
| Language | TypeScript (strict) | `"strict": true` in tsconfig |
| Styling | Tailwind CSS v3+ | Dark theme, custom token set |
| Animations | Framer Motion | Scroll reveals, hero entrance |
| Blog/MDX | `next-mdx-remote` | No CMS, `.md`/`.mdx` files in `/content/posts` |
| Rendering | Static + ISR | No DB, GitHub API uses ISR (60s revalidate) |
| Icons | Lucide React | Consistent with existing stack |
| Deployment | PM2 + Nginx on redeye-prod | Same pattern as other apps |

---

## Pages & Routes

### `/` — Home/Hero
- Full-viewport hero: name, tagline, CTA button (→ Projects or Contact)
- Animated entrance (Framer Motion fade+slide)
- Subtle gradient/noise background texture
- Below fold: teaser rows for Projects and Writing (2–3 items each)

### `/projects` — Projects
- Grid of project cards (2-col desktop, 1-col mobile)
- Data source: GitHub API (ISR, 60s) pulling from `red-claw` + `thegodshatetexas` orgs
- Exclude: forks, archived, repos named `*.github.io`
- Manual override: `content/projects.json` — if present, use it instead of API (allows custom ordering, descriptions, live URLs)
- Card fields: name, description, tags (language/tech), GitHub link, live URL (optional), stars

### `/writing` — Blog
- List view: post title, date, 1-line excerpt, estimated read time
- Post route: `/writing/[slug]`
- Content: `.mdx` files in `content/posts/`
- Frontmatter fields: `title`, `date` (ISO), `excerpt`, `tags[]`, `draft` (bool, default false)
- Draft posts hidden in production
- Syntax highlighting: `rehype-highlight` or `rehype-pretty-code`

### `/about` — About
- Bio, background, personality — Greg's voice
- Content: editable via `content/about.mdx` (not hardcoded in JSX)
- Optional photo/avatar slot

### `/contact` — Contact
- Primary: mailto link (`mailto:greg@greghayes.com` — confirm email with Greg)
- Social links: GitHub, LinkedIn, Twitter/X (whatever Greg uses)
- No backend form for MVP — mailto only

---

## Data Models

### Project (from GitHub API or override)
```ts
interface Project {
  name: string;
  description: string | null;
  url: string;                // GitHub repo URL
  liveUrl?: string;           // Override only
  language: string | null;
  stars: number;
  updatedAt: string;          // ISO date
  featured?: boolean;         // Override only
  tags?: string[];            // Override only (tech stack)
}
```

### Post (frontmatter)
```ts
interface PostFrontmatter {
  title: string;
  date: string;         // ISO 8601
  excerpt: string;
  tags?: string[];
  draft?: boolean;
}
```

---

## File Structure

```
greghayes-com/
├── app/
│   ├── layout.tsx            # Root layout, dark bg, global nav
│   ├── page.tsx              # Home/Hero
│   ├── projects/page.tsx
│   ├── writing/
│   │   ├── page.tsx          # Post list
│   │   └── [slug]/page.tsx   # Individual post
│   ├── about/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── layout/               # Nav, Footer
│   ├── ui/                   # Buttons, Cards, Tags
│   ├── home/                 # Hero, teasers
│   ├── projects/             # ProjectCard, ProjectGrid
│   └── writing/              # PostCard, PostList, MDXContent
├── content/
│   ├── about.mdx
│   ├── posts/                # Blog posts as .mdx files
│   └── projects.json         # Optional manual project list
├── lib/
│   ├── github.ts             # GitHub API fetch + cache
│   └── posts.ts              # MDX file reading utilities
├── public/
│   └── og-image.png          # OpenGraph image
├── tailwind.config.ts        # Dark theme tokens
└── next.config.ts            # MDX, redirects, ISR config
```

---

## Design Tokens (Tailwind)

```ts
// tailwind.config.ts — extend colors
colors: {
  bg: {
    base: '#0a0a0a',
    surface: '#111111',
    muted: '#1a1a1a',
  },
  text: {
    primary: '#f5f5f5',
    muted: '#888888',
  },
  accent: '#ef4444',    // red-500 — confirm with Greg (redeye brand)
  border: '#222222',
}
```

---

## Infrastructure

### Server: redeye-prod (44.251.95.126)
- Ubuntu 24.04, PM2 + Nginx
- App runs on internal port (e.g. 3003 — confirm no conflict with existing apps)
- Build: `npm run build` → `npm start` via PM2
- PM2 app name: `greghayes-com`

### Nginx Config: `/etc/nginx/sites-available/greghayes.com`
```nginx
server {
    listen 80;
    server_name greghayes.com www.greghayes.com;
    location / {
        proxy_pass http://localhost:3003;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```
- SSL: Let's Encrypt (`certbot --nginx -d greghayes.com -d www.greghayes.com`)

### DNS (Route53) — greghayes.com
- `A @ → 44.251.95.126` (add or update)
- `A www → 44.251.95.126`
- **⚠️ DO NOT touch MX records** — Google Workspace email lives here

### Redirects (Phase 2)

**greghay.es** — currently has static HTML at `/var/www/greghay.es`  
Option A (Nginx-level, clean): Add Nginx server block that 301s all traffic to greghayes.com  
Option B (Next.js): Add to `next.config.ts` redirects  
→ Recommend Option A (Nginx) since it's a separate domain, not a path redirect

```nginx
# greghay.es redirect
server {
    listen 80;
    server_name greghay.es www.greghay.es;
    return 301 https://greghayes.com$request_uri;
}
```
Same pattern for greghayes.co.

---

## GitHub API Details

```ts
// lib/github.ts
const GITHUB_ACCOUNTS = ['red-claw', 'thegodshatetexas'];
const EXCLUDE_PATTERNS = [/\.github\.io$/, /^\.github$/];

// Fetch via: GET /users/:username/repos?type=public&sort=updated&per_page=100
// Filter: !fork && !archived && !matchesExcludePattern
// Revalidate: 60 seconds (ISR)
// Env: GITHUB_TOKEN (optional, raises rate limit from 60 to 5000 req/hr)
```

---

## MVP Scope (Phase 1)

- [ ] Scaffold repo, TypeScript, Tailwind, dark theme tokens
- [ ] Home/Hero page with Framer Motion entrance
- [ ] Projects page (GitHub API + ISR)
- [ ] About page (MDX content)
- [ ] Contact page (mailto + social links)
- [ ] Deploy to redeye-prod, Nginx for greghayes.com
- [ ] SSL cert via Let's Encrypt

## Phase 2 Scope

- [ ] Writing/Blog (MDX posts, syntax highlighting, list + detail views)
- [ ] Animations polish (scroll reveal on sections, subtle parallax on hero)
- [ ] OpenGraph / SEO meta (per-page og:title, og:description, og:image)
- [ ] greghay.es → greghayes.com redirect (Nginx 301)
- [ ] greghayes.co → greghayes.com redirect (Nginx 301)

---

## Open Questions (Need Greg Before Rex Starts)

1. **Email address** — What's the contact email? `greg@greghayes.com`? Something else?
2. **Accent color** — Red-500 (#ef4444) assumed from redeye brand. Confirm or override.
3. **Port number** — What port is free on redeye-prod for the Next.js app? Need to confirm no clash with existing PM2 apps.
4. **GitHub account(s)** — Confirm which accounts to pull projects from: `red-claw` and/or `thegodshatetexas`?
5. **LinkedIn / social links** — What handles does Greg want on the contact page?
6. **Avatar/photo** — Does Greg want a photo on the About page, or text-only?
7. **Repo name** — `greghayes-com` or `portfolio` under red-claw GitHub?

---

## Risks

- **MX records** — Any DNS automation must be scoped to A records only. One wrong API call nukes Greg's Google Workspace email. Handled by explicit constraint in Atlas instructions.
- **GitHub API rate limits** — Without a token, limited to 60 req/hr. ISR caching mitigates, but GITHUB_TOKEN should be set in prod env.
- **PM2 port conflict** — Unknown which ports are in use on redeye-prod. Atlas should check before deploying.
- **greghay.es static files** — Archive before removing, don't delete. Files at `/var/www/greghay.es`.
