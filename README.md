# Eng. Sureshkumar — Portfolio

A premium, dark-navy glassmorphism portfolio for **Eng. Sureshkumar**, Building Services / MEP engineer and BMS specialist based in Riyadh, Saudi Arabia.

The site is a React + TypeScript single-page application with independent **Academic**, **Social**, **Knowledge Hub** and **Contact** experiences. The existing professional portfolio stays external and is opened from the navigation and the home page — it is not duplicated here.

---

## Quick start

Requirements: **Node.js 20.19+** (or 22.12+) and npm.

```powershell
cd "D:\Open AI\portfolio"
npm install
npm run dev
```

Open `http://localhost:5180` for the combined site. The Social entry launches separately on `http://localhost:5181` with `npm run dev:social`.

Other commands:

```powershell
npm run build        # TypeScript project build + production bundle into dist/
npm run preview      # Serve the production build locally
npm run lint         # Oxlint

npm run dev:social   # Same site, Social as the entry page, on http://localhost:5181/
npm run build:social # Production build of the Social entry into dist-social/
```

> On PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd` (for example `npm.cmd run build`).

### Two launch modes, one website

There is no second project and no copied code. `dev:social` starts the same Vite app with `--mode social`, so:

- `npm run dev` → the combined site at `http://localhost:5180/`, starting on Home.
- `npm run dev:social` → the same combined site at `http://localhost:5181/`, starting on the Social page.

In social mode the Social nav item becomes the root (`/`) page, the breadcrumb drops the redundant Home step, and every other route — Professional, Academic, Projects, Knowledge Hub, Contact — is still present. Nothing is separated from the main website; only the entry point and port differ.

---

## What is included

| Route | Page | Highlights |
| --- | --- | --- |
| `/` | Home | Compact hero, three uniquely designed cards (Professional / Academic / Social) that open dedicated pages, a live-apps launchpad strip, a professional spotlight and a professional gallery strip |
| `/professional` | Professional preview | Compact TV-style browser frame embedding the existing GitHub Pages portfolio, “About My Professional Journey”, six highlights and an “Explore Full Professional Portfolio” action |
| `/academic` | Academic | Full academic content — education timeline, thesis/research library, publications with honest status labels, academic document library with PDF preview (no embedded frame) |
| `/academic/portfolio` | Academic alias | Renders the same full academic page, kept for existing links |
| `/academic/research/:slug` | Research detail | Abstract, objectives, methodology, findings, keywords, draft status |
| `/social` | Social & Personal | Full social content — two YouTube channel panels with real uploads, photo gallery with filters, blog, personal interests, verified social links (no embedded frame) |
| `/social/portfolio` | Social alias | Renders the same full social page, kept for existing links |
| `/social/gallery` | Social gallery | Filterable masonry gallery of nature, travel, architecture and personal photography with a keyboard-accessible lightbox |
| `/social/blog/:slug` | Blog article | Full article with reading time, tags and related content |
| `/projects` | Launchpad | Websites, web applications and tools kept as three separate kinds, with a featured live site, kind filters, verified launch links, public source links and honest status badges |
| `/knowledge-hub` | Knowledge Hub | Searchable/filterable technical library, levels, categories and SVG technical diagrams; pins the HVAC actuators field guide as the featured article |
| `/knowledge-hub/types-of-actuators-in-hvac` | HVAC actuators field guide | Dedicated guide with four schematic SVG diagrams, reference equipment photos with lightbox, comparison table, field guide, the source article's embedded PIBCV video and further-learning links, based on the AircondLounge article |
| `/knowledge-hub/:slug` | Knowledge article | Structured sections, references, related reading |
| `/contact` | Contact | Validated form, direct email/phone/LinkedIn/GitHub, copy-to-clipboard, maps link |
| `/admin` | Content Studio | Supabase-authenticated CRUD for all content collections, the three preview pages, social links, media uploads, the contact inbox and the security dashboard (not linked publicly) |
| any unknown path | 404 | Designed not-found page with routes back into the site |

### Interaction details

- **Preview cards** — the three homepage cards are route links. Professional opens `/professional`, Academic `/academic` and Social `/social`; browser Back returns to the homepage naturally. Nothing is embedded below the cards any more.
- **Professional preview page** — Back to Home, page title and subtitle, a compact TV-style browser window, an introduction, six highlights, a prominent “Explore full…” action and the footer. The frame is deliberately height-capped (300–480 px) so the introduction stays visible.
- **Embedded previews** — the Professional frame has browser-style chrome, the site title and URL, a loading overlay, a reload control and an always-visible **Open Full Website** action. Sites that send `X-Frame-Options` or a restrictive CSP cannot be embedded; after eight seconds the page explains this and offers the direct link. It never tries to bypass the header.
- **Academic and Social** — these routes now render their full content pages directly, with no embedded iframe or TV-style frame. `/academic/portfolio` and `/social/portfolio` remain as compatibility aliases for existing links and bookmarks.
- **Content ownership** — professional gallery categories (Engineering & Buildings, Solar & Energy, Projects) stay on the professional homepage; Social shows only Nature & Landscapes, Travel & Architecture and Personal images. The two YouTube channels and their uploads appear only on Social.
- **Projects taxonomy** — the launchpad deliberately separates *kind* (Website, Web app, Tool) from *field* (Engineering, Travel, Career, Sports, Publishing, Automation). Filters follow kind, each card states both, and the three kind cards at the top double as filters. Only real, verified URLs are launchable; source-only and local builds are labelled rather than linked somewhere broken. Projects without a real screenshot use a designed, reduced-motion-safe animated preview instead of fabricated imagery.
- **Theme** — light/dark toggle in the header. The choice is stored in `localStorage` (`sk-portfolio-theme`) and applied before first paint by a small inline script in `index.html`, so there is no flash.
- **Search** — press `Ctrl K` / `⌘ K`, or use the header search button. Search covers research, publications, documents, blog posts and knowledge articles. Results are keyboard navigable.
- **Gallery lightbox** — click any photograph; use ← → to browse, `Esc` to close. Focus is trapped and restored, and background scrolling is locked.
- **PDF preview** — document and research PDFs open in an in-page viewer with a download action. Files that have not been uploaded are labelled *Not published* and never produce a broken download.
- **Unconfigured links** — YouTube, document and profile links that have no verified URL show a clear setup message (toast) instead of a dead link.
- **Contact form** — client-side validation with accessible error messages. Without Supabase it prepares a `mailto:` message; with Supabase it inserts into `contact_messages`, and falls back to email if the insert fails.
- **Accessibility** — skip link, semantic landmarks, labelled controls, visible focus styles, reduced-motion support, dialog focus management, and `aria-live` status messages.
- **Responsive** — mobile-first layout, collapsible mobile navigation, fluid typography and imagery.

---

## Tech stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS 3.4** with RGB CSS-variable theme tokens
- **Framer Motion** for restrained reveal and dialog motion
- **React Router 7**
- **Lucide React** icons (brand marks are local SVGs in `src/components/common/BrandIcons.tsx`)
- **Supabase JS** — optional, public anon key only
- **Fontsource** self-hosted fonts: Inter, Manrope, Caveat

---

## Project structure

```text
portfolio/
├─ public/
│  ├─ assets/
│  │  ├─ academic/ backgrounds/ blog/ documents/ gallery/ hero/
│  │  ├─ knowledge/ profile/ research/ videos/
│  │  └─ documents/sureshkumar-cv.pdf
│  └─ favicon.svg
├─ src/
│  ├─ admin/          # authenticated content studio (/admin)
│  ├─ components/
│  │  ├─ academic/    # timeline, research/publication lists, document library
│  │  ├─ common/      # UI primitives, search, lightbox, PDF viewer, brand icons
│  │  ├─ contact/     # validated contact form
│  │  ├─ home/        # hero, cards, research/professional/gallery previews
│  │  ├─ knowledge/   # library, filters, technical diagrams
│  │  ├─ layout/      # header, navigation, mobile menu, footer
│  │  └─ social/      # YouTube, gallery grid, blog, interests, links
│  ├─ context/        # theme, toast and content providers
│  ├─ data/           # ALL editable content and configuration
│  ├─ hooks/          # metadata, active section, dialogs
│  ├─ lib/            # search index and utilities
│  ├─ pages/          # route components
│  ├─ services/       # Supabase client, content sync, contact delivery
│  ├─ styles/         # design tokens and component classes
│  └─ types/          # shared TypeScript models
├─ supabase/schema.sql
├─ .env.example
└─ index.html
```

Content is deliberately centralised in `src/data/`:

| File | Contents |
| --- | --- |
| `config.ts` | Professional portfolio URL, CV, imagery, external profiles, contact details, setup hints |
| `profile.ts` | Name, biography, expertise, languages, memberships, principles |
| `navigation.ts` | Header/footer navigation |
| `academic.ts` | Qualifications and academic documents |
| `research.ts` | Research entries and publications |
| `social.ts` | Videos, gallery, blog posts and social links |
| `knowledge.ts` | Knowledge Hub articles |

---

## Configuration

Copy `.env.example` to `.env` and edit:

```dotenv
VITE_PROFESSIONAL_PORTFOLIO_URL=https://suresh199920.github.io/portfolio-site/
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Only `VITE_*` values reach the browser. **Never** put a Supabase service-role key (or any other secret) in this file.

### Professional portfolio link

The verified live URL is the default in `src/data/config.ts`. Override it with `VITE_PROFESSIONAL_PORTFOLIO_URL` or in `/admin → Site content`. The homepage card and the header link open `/professional`; if the URL is missing, that page shows a clear “Website URL not configured” state instead of a broken frame.

### CV and documents

- CV: `public/assets/documents/sureshkumar-cv.pdf` → `CV_URL` in `src/data/config.ts`.
- Academic documents: add files under `public/assets/documents/`, then set `fileUrl` on the matching record in `src/data/academic.ts`.
- External certificates (for example Google Drive): set `externalUrl` instead. Records keeping both fields `null` show **Not published**.

### YouTube

Two real channels are configured in `src/data/config.ts`:

- **GlobeTrekkerAdventures** — `@actworld6331` / `UCH3rkqXvxidUfRNIB5HIDRQ`
- **Daily English & Books** — `@dailyenglishbooks` / `UCeXdVNKLUajXJ6XmTPaOTEw`

The Social page groups recent uploads by channel using `channelId`. Real video URLs and thumbnails live in `src/data/social.ts`; the admin can extend or re-order them under **Videos** and choose the channel for each row. Clicking a card opens the actual YouTube video, and the Subscribe / Visit buttons open the authentic channel.

### Contact details

Real public details are already configured in `src/data/config.ts`:

- `CONTACT_EMAIL` — `k.sureshkumar199920@gmail.com`
- `CONTACT_PHONE` — `+966 57 857 5624`
- LinkedIn and GitHub — verified profile URLs
- Location — Riyadh, Saudi Arabia

---

## Optional Supabase setup

The public site works fully without Supabase. `src/services/content.ts` loads published rows when credentials are present, and otherwise uses the local data files. A failed fetch also falls back to local content, so the UI never breaks.

1. Create a Supabase project.
2. Open **SQL Editor**, paste `supabase/schema.sql` and run it. This creates the content tables, contact messages, admin allow-list, update triggers, Row Level Security policies and the `portfolio-media` storage bucket. The script is idempotent: projects set up before the dedicated preview pages existed should run it again so `preview_sections` gains the `page_title` and `page_subtitle` columns the admin now edits.
3. In **Project Settings → API**, copy the **Project URL** and the **anon public** key.
4. Put them in `.env` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
5. Restart `npm run dev`.

The frontend then:

- reads `qualifications`, `research_papers`, `publications`, `academic_documents`, `videos`, `gallery_images`, `blog_posts` and `knowledge_articles`;
- writes contact submissions to `contact_messages`;
- never uses a service-role key.

Once at least one remote collection has rows, the site uses Supabase for all collections (so deleting every row of one collection does not silently restore the bundled demo content). Before any content is imported, the site keeps using `src/data/`.

---

## Content Studio (`/admin`)

The admin is deliberately **local-first**: you can run it on your own machine with a Supabase cloud project, edit content, and deploy the public site later. It is not linked from the public navigation.

### What it manages

- **Dashboard** — content counts, unread enquiries, schema/storage status, quick links.
- **Site content** — hero heading and description, footer note, profile/hero images, and the three preview pages (card title, subtitle, page title, page subtitle, preview URL, image, introduction, highlights, related links, publish/hide, delete and restore).
- **Social links** — official YouTube, LinkedIn, GitHub, Instagram, Facebook, X (Twitter), TikTok and Telegram entries with URL, handle, enable/hide, preview, delete and restore. New platforms ship hidden with no URL; enter the real profile URL and Publish to show it on the site.
- **Content collections** — qualifications, research papers, publications, academic documents, videos, gallery images, blog posts and Knowledge Hub articles, with Save / Cancel / Preview / Publish / Delete.
- **Media library** — image and PDF uploads to the `portfolio-media` bucket.
- **Messages** — read, mark read/unread, reply and delete contact-form submissions.
- **Security** — verification status, MFA factors, recovery codes, password and email changes, global sign-out and the audit log.
- **Settings** — connection details, starter-content import and JSON backup.

Every admin screen writes to Supabase. When Supabase is configured, nothing is simulated and `/admin` requires the full password → email code → authenticator sign-in.

### Local studio without Supabase

When Supabase is **not** configured, `npm run dev` shows a passcode-gated local studio at `/admin` so social links can be edited before a backend exists:

- Set `VITE_LOCAL_ADMIN_EMAIL` and `VITE_LOCAL_ADMIN_PASSWORD` in `.env.local` (see `.env.example`) and restart the dev server.
- Sign-in is checked against those values only; there is no MFA step.
- Social link edits are saved in this browser's `localStorage` and appear immediately on the local site in the same browser.
- The local studio is enabled only while `import.meta.env.DEV` is true and Supabase is unconfigured — production builds always require Supabase.

### Database entities

Created by `supabase/schema.sql`:

| Table | Purpose |
| --- | --- |
| `site_settings` | Single-row homepage copy and imagery |
| `preview_sections` | Professional / Academic / Social cards and dedicated pages: page title, subtitle, iframe URL, intro, highlights, links, visibility |
| `social_links` | Official profile URLs, handles and enable flags |
| `media_assets` (storage objects) | Uploaded images and PDFs in `portfolio-media` |
| Content tables | `qualifications`, `research_papers`, `publications`, `academic_documents`, `videos`, `gallery_images`, `blog_posts`, `knowledge_articles` |
| `contact_messages` | Public form submissions |
| `admin_users` | Allow-list of administrator user ids |
| `admin_recovery_codes` | SHA-256 hashes of single-use recovery codes |
| `admin_recovery_sessions` | One-hour emergency sessions opened by a recovery code |
| `audit_logs` | Login, logout, security, content and media events (no secrets) |

### Authentication flow

`/admin` requires three factors, in order:

1. **Password** — `signInWithPassword`. The account must exist in `auth.users` **and** `public.admin_users`.
2. **Email one-time code** — `signInWithOtp` sends the code, `verifyOtp` checks it. Code requests have a 60-second client cooldown and Supabase’s own server-side rate limits.
3. **Authenticator (TOTP)** — first login enrols a factor (`mfa.enroll`, QR + secret), later logins verify it (`mfa.challenge` / `mfa.verify`). There is no “skip” and no silent downgrade: if a factor fails you stay on that step.

Once verified, the JWT reaches **AAL2** and the database policies allow writes. A single-use recovery code can open a one-hour emergency session if the authenticator is lost; the session is stored server-side and checked by the `is_admin_mfa()` policy function.

Sessions expire on Supabase’s JWT lifetime, and an idle admin tab signs out after 30 minutes of no mouse, keyboard, touch or scroll input. “Sign out everywhere” revokes all refresh tokens. Password recovery is a one-time Supabase email link handled at `/admin/reset`.

**Enforcement boundary.** The authenticator is verified by Supabase and enforced in RLS through the `aal` claim, so no UI bug or local storage edit can grant write access without it. The email-code step is a client-side login gate backed by Supabase’s server-side OTP verification; an attacker who tampered with the browser gate would still need a valid AAL1 session **and** the enrolled authenticator to reach AAL2. Fully server-enforcing the email step would require an Edge Function with the service-role key; that is not included here and is documented rather than claimed.

### One-time setup

1. **Create a Supabase project** at <https://supabase.com/dashboard>.
2. **Run `supabase/schema.sql`** in the SQL Editor. It is idempotent and creates the content, homepage, security and audit tables, functions, policies and the `portfolio-media` bucket.
3. **Add environment variables** to `.env`:
   ```dotenv
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```
   Never use the service-role key in this file.
4. **Create an administrator** in **Authentication → Users** with your email and a strong password, then confirm the email.
5. **Allow that user into the admin** in the SQL Editor:
   ```sql
   insert into public.admin_users (user_id, email)
   select id, email from auth.users
   where email = 'you@example.com'
   on conflict (user_id) do nothing;
   ```
6. **Disable public sign-ups** in **Authentication → Providers → Email**. Administrators are created manually.
7. **Enable email delivery** in **Authentication → Email Templates / SMTP**. The email one-time-code step needs `{{ .Token }}` in the template, and a working SMTP provider (the built-in Supabase mailer is rate-limited and meant for testing). Without email delivery this step cannot be completed.
8. **Enable TOTP** in **Authentication → Multi-Factor Authentication** (Supabase projects normally have it on by default).
9. Restart `npm run dev`, open <http://localhost:5173/admin> and sign in.
10. Scan the authenticator QR code, verify a code, then generate recovery codes in **Security**.
11. In **Settings → Import starter content**, copy the bundled collections into Supabase.

Uploads go to the public `portfolio-media` bucket. Only images (JPEG, PNG, WebP, AVIF, GIF) and PDFs up to 20 MB are allowed.

### Security model

- Row Level Security is enabled on every content, homepage and security table.
- Anonymous visitors can `select` **published** content, visible preview sections and enabled social links only. Unpublished rows are not readable through the anon key.
- Content writes, message reads/updates/deletes and storage uploads require a signed-in administrator at **AAL2** (verified TOTP) or a valid one-hour recovery session, enforced by `public.is_admin_mfa()` in the policies — not only by hidden UI.
- The browser only ever holds the anon key. The service-role key stays in the Supabase dashboard.
- Recovery codes are generated with the Web Crypto API, hashed with SHA-256 before storage, displayed once, invalidated on use and regenerated only after an AAL2 re-verification.
- Audit logging goes through a `SECURITY DEFINER` function and never records passwords, OTPs, recovery codes, tokens or MFA secrets.
- Supabase Auth provides server-side rate limiting and brute-force protection; tune the limits in **Authentication → Rate Limits**. The app adds a 60-second OTP cooldown, a 15-minute client OTP freshness window and the 30-minute inactivity timeout.
- There is no public admin registration route.

### What still needs configuration

- A real Supabase project, the anon key and a confirmed admin user.
- A working SMTP/email provider for the email OTP step.
- A deployed URL for the professional preview (the existing GitHub Pages URL is the default).
- The Academic and Social routes render full pages; the Professional preview embeds the GitHub Pages site by default.
- New-device login email alerts require a Supabase Auth Hook or custom SMTP; they are not claimed as built in.

### Local fallback behaviour

If Supabase is not configured, `/admin` shows the setup instructions instead of pretending to save. The public site continues to render from `src/data/`. Contact-form submissions open the visitor’s email app until Supabase is connected.

---

## Content honesty rules

This build intentionally avoids invented facts:

- **No fake URLs** — unconfigured links are disabled with a setup explanation.
- **No invented credentials or awards.**
- **No fabricated publication venues or findings** — research entries are marked *Draft*, *In preparation* or *Manuscript in preparation* where that is the true state.
- **No fake education dates** — qualifications reproduce the supplied records.
- **No pretend video playback** — preview cards say they are samples until real links are added.

If a fact changes, update the matching `src/data/` file; nothing is hard-coded in page components.

---

## Deployment

The app uses `BrowserRouter`, including detail routes such as `/academic/research/:slug`. The host must therefore serve `index.html` for unknown paths.

### Vercel / Netlify

- Build command: `npm run build`
- Output directory: `dist`
- Add the environment variables from `.env.example` in the host dashboard.

### GitHub Pages

1. Set the base path in `vite.config.ts` to your repository name, for example `base: '/portfolio/'`.
2. Build with `npm run build`.
3. Publish `dist/` (for example with `gh-pages`).
4. Add a `404.html` copy of `index.html` so deep links work, or use hash routing.

Do not overwrite the existing static portfolio at the repository root; this app lives in `portfolio/` and builds to `portfolio/dist/`.

---

## Verification

```powershell
npm.cmd run build
npm.cmd run lint
```

The production build compiles TypeScript with `noUnusedLocals`, `noUnusedParameters` and `verbatimModuleSyntax`, then bundles the app into `dist/`.

A passing build verifies types and bundling only. Live Supabase flows — email OTP delivery, TOTP enrolment/verification, recovery-code redemption and the AAL2 policies — require a configured project with an SMTP provider and were **not** executed in this workspace. Test them after completing the setup steps above.

---

## License and content

Personal portfolio content and photographs belong to Eng. Sureshkumar. Stock imagery under `public/assets/` is used for presentation only. Replace any stock image with your own photography before publishing if preferred.
