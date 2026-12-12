# Leen El Zoubi — Portfolio & Freelance Requests

A personal portfolio and freelance-request site for **Leen El Zoubi**, data
scientist & AI engineer. Built with Next.js and a light editorial design with
pixel-art accents.

- **Home** — hero, player card, selected projects, about teaser, freelance CTA
- **About** — CV summary, education, skills, experience, awards, leadership, languages
- **Projects** — all four CV projects with individual case-study pages
  (description, tools & methods, live demo, documentation, repository)
- **Freelance requests** — validated form → automatic confirmation email →
  stored request → private review inbox at `/admin`
- **Contact** — email, LinkedIn and GitHub in the header and footer on every page
- **Two deployments** — full app on Vercel, static mirror on GitHub Pages

---

## Stack and why

| Choice | Why |
| --- | --- |
| **Next.js 16 (App Router) + TypeScript** | First-class Vercel support, API routes keep email/storage keys server-side, and the same code can produce a static export for GitHub Pages. |
| **Tailwind CSS v4** | Fast, consistent implementation of the reference palette, typography and responsive layout. |
| **Nodemailer over SMTP** | Sends the confirmation email without needing a custom domain — a Gmail App Password is enough. Swapping to Resend/Brevo/Postmark later is just an env-var change. |
| **Upstash Redis** | Serverless-friendly request storage with a free tier and one-click Vercel integration. |
| **Zod** | One schema validates the form on the client *and* on the server. |
| **Formspree** | Fallback endpoint for the GitHub Pages mirror, which cannot run server code. |

---

## Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev
```

Open <http://localhost:3000>.

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (Vercel-style, API routes enabled) |
| `npm run start` | Serve the production build |
| `npm run build:pages` | Static export for the GitHub Pages mirror (`out/`) |
| `npm run typecheck` | TypeScript check without emitting |

> **Local without keys:** the site still runs. Requests are kept in memory
> (lost on restart) and emails are skipped; the form shows an accurate message.

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical site URL, used in metadata and emails. |
| `SMTP_HOST` | yes | `smtp.gmail.com` for Gmail. |
| `SMTP_PORT` | yes | `465` (SSL) or `587` (STARTTLS). |
| `SMTP_USER` | yes | The Gmail address sending the emails. |
| `SMTP_PASS` | yes | 16-character Google **App Password** (not the account password). |
| `EMAIL_FROM` | yes | Display "from" address — normally the same as `SMTP_USER`. |
| `EMAIL_TO` | yes | Where new requests are delivered to you. |
| `UPSTASH_REDIS_REST_URL` | yes | Upstash REST URL. |
| `UPSTASH_REDIS_REST_TOKEN` | yes | Upstash REST token. |
| `ADMIN_PASSWORD` | yes | Password for `/admin`. |
| `ADMIN_SECRET` | yes | Long random string used to sign the admin cookie. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Pages only | Formspree endpoint for the static mirror. **Do not set this on Vercel.** |
| `NEXT_PUBLIC_BASE_PATH` | Pages only | `/leen-portfolio`; set by the workflow. |

Generate an `ADMIN_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Email setup (Gmail App Password)

1. Turn on **2-Step Verification** for the Google account.
2. Open <https://myaccount.google.com/apppasswords>.
3. Create an app password named e.g. `portfolio-site` and copy the 16 characters.
4. Set `SMTP_USER` to the Gmail address and `SMTP_PASS` to the app password.
5. Set `EMAIL_TO` to the inbox where you want to read requests (can be the same address).

What gets sent on a successful submission:

1. **Confirmation** to the requester, with their project details and request ID.
2. **Notification** to `EMAIL_TO`, with `Reply-To` set to the requester so a
   direct reply reaches them.

If you later buy a domain, you can move to Resend (or any SMTP provider) by
changing `SMTP_HOST`/`SMTP_PORT`/`SMTP_USER`/`SMTP_PASS`/`EMAIL_FROM`.

---

## Request storage (Upstash Redis)

1. Create a free database at <https://console.upstash.com>.
2. Copy **UPSTASH_REDIS_REST_URL** and **UPSTASH_REDIS_REST_TOKEN**.
3. Add them to `.env.local` (and to Vercel).
4. On Vercel you can also use **Storage → Marketplace → Upstash** and the
   integration will inject both variables automatically.

Requests are stored in the list `freelance_requests`, newest first, capped at
1,000 entries.

---

## Private request inbox

- URL: `/admin` (not linked anywhere, excluded from robots).
- Sign in with `ADMIN_PASSWORD`; the session is an `httpOnly`, signed cookie
  valid for 12 hours.
- Shows name, email, budget, date, description and a one-click reply link.
- Available on the Vercel deployment only (the static mirror has no server).

---

## Deploy to Vercel

1. Push this repository to GitHub (already done: `leenelzoubii/leen-portfolio`).
2. Go to <https://vercel.com/new> and import the repository.
3. Framework preset: **Next.js** (auto-detected). Leave build settings default.
4. Add every variable from the table above under **Settings → Environment
   Variables** (Production + Preview). Use your future Vercel URL for
   `NEXT_PUBLIC_SITE_URL`.
5. Deploy.
6. After the first deploy, update `NEXT_PUBLIC_SITE_URL` to the real domain
   (e.g. `https://leen-portfolio.vercel.app`) and redeploy so metadata and
   emails use the right URL.
7. Test: submit the form, check the confirmation email, check `/admin`.

> Never put `SMTP_PASS`, `ADMIN_PASSWORD` or Upstash tokens in `NEXT_PUBLIC_*`
> variables — those are compiled into the browser bundle.

---

## GitHub Pages mirror

The mirror is built by `.github/workflows/pages.yml` on every push to `main`.

1. Create a free form at <https://formspree.io> and copy its endpoint
   (`https://formspree.io/f/xxxxxxxx`).
2. In the GitHub repository: **Settings → Secrets and variables → Actions →
   Variables → New repository variable**
   - Name: `NEXT_PUBLIC_FORM_ENDPOINT`
   - Value: your Formspree endpoint
3. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Push to `main` (or run the workflow manually). The site appears at
   `https://leenelzoubii.github.io/leen-portfolio/`.

**What works on the mirror:** every page, navigation, responsive layout, and
the request form (submitted through Formspree to your inbox).

**What does not:** the automatic confirmation email to the requester and the
`/admin` inbox — both need a server. Vercel is the canonical deployment, so
share that URL publicly.

---

## Editing content

| What | Where |
| --- | --- |
| Name, role, summary, contact links, stats | `content/site.ts` |
| Skills, experience, education, awards, leadership, languages | `content/site.ts` |
| Projects, tools, methods, links, documentation text | `content/projects.ts` |
| Colors, fonts, shadows, grid texture | `app/globals.css` |
| Header / footer | `components/site-header.tsx`, `components/site-footer.tsx` |

### Placeholders still to fill

These are intentionally marked **"to be added"** on the site because the CV does
not contain them:

- Live demo URLs (JASMINE, Manara, ACR, mental-health analysis)
- GitHub repository links for **JASMINE** and the **mental-health analysis**
  (Manara and ACR already link to their public repos)
- Documentation links / write-ups for all projects
- The optional **CV PDF**: add it to `public/` and link it from the About page

The profile photo lives at `public/profile/leen-graduation.jpg` and is used on
the home player card and the About page. Replace that file (keeping the name)
to swap the portrait.

Search for `null` in `content/projects.ts` to find every missing link.

---

## Design notes

- **Layout & palette** follow the editorial reference: cream paper, sage green,
  soft pink, near-black ink, dashed frame, graph-paper texture and marquees.
- **Pixel accents** from the arcade reference: Silkscreen labels, "player card"
  and "window" panels, hard offset shadows, mission numbering.
- **Typography:** Space Grotesk (display), Inter (body), Silkscreen (small
  pixel labels only — never paragraphs).
- **Accessibility:** semantic landmarks, skip link, labelled fields,
  `aria-invalid`/`aria-describedby` errors, visible focus rings, contrast-safe
  pairs, `prefers-reduced-motion` support. Lighthouse: 100 accessibility, 100
  SEO, 100 best practices on the main pages.
- **Responsive:** single-column mobile → two-column cards at `sm` → full
  editorial grid at `lg`.

---

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| Form succeeds but no email arrives | Check `SMTP_USER`/`SMTP_PASS`, that 2-Step Verification is on, and that the App Password is 16 characters with no spaces. Gmail errors appear in the Vercel function logs. |
| `confirmationSent: false` in the response | The request was stored, but SMTP failed. The requester still sees a success state and your inbox notification attempt is logged. |
| `/admin` shows "Server required" | You are on the GitHub Pages mirror; use the Vercel URL. |
| Requests disappear after a restart (local) | Upstash is not configured, so the in-memory dev store is used. |
| GitHub Pages form does nothing | The `NEXT_PUBLIC_FORM_ENDPOINT` repository variable is missing, so the form falls back to a non-existent API on a static host. |
| Static export fails locally | Run `npm run build:pages` (it temporarily moves server-only routes aside). |

---

## License

Personal project — content and CV details belong to Leen El Zoubi.
