# Portfolio

Personal developer portfolio: React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion · React Router · Lucide.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # typecheck + production build → dist/
npm run preview   # serve the production build
```

## Make it yours: everything editable lives in `src/data/`

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Name, initials, role, availability, **email, WhatsApp, phone, LinkedIn / GitHub / Instagram** |
| `src/data/projects.ts` | Project cards and `/projects/:slug` detail pages: features, tech, approach, links, screenshots |
| `src/data/content.ts` | Nav, services, process steps, tech stack, "why work with me", form options (types, budgets, timelines) |

**Placeholders:** contact fields and social URLs are empty on purpose. Anything left `''` is **hidden in production**. During `npm run dev` it appears as a dashed "dev: set … in src/data/site.ts" hint so you can see what's missing. The floating WhatsApp button appears once `whatsapp` is set.

### Project screenshots
Each project shows a coded interface preview (sample data) until you add real screenshots:

1. Put images in `public/projects/` (e.g. `gym-desktop.webp` at 1200×750, `gym-mobile.webp` at 390×820).
2. In `projects.ts`, set `media: { desktop: '/projects/gym-desktop.webp', mobile: '/projects/gym-mobile.webp' }`.

The `Live Demo` and `Source` buttons render only when `liveUrl` / `repoUrl` are set.

### TODO before launch
- [ ] Confirm the name and initials in `site.ts`, `index.html` and `public/favicon.svg`
- [ ] Add email / WhatsApp / social links in `site.ts`
- [ ] Add a `tech` list for Class Management System and Roadma(L) (currently empty, so platforms are shown instead)
- [ ] Add screenshots and live URLs where available
- [ ] Set up contact form delivery (below) and `VITE_SITE_URL`
- [ ] Regenerate `public/og-image.png` if you change the name

## Contact form delivery

Copy `.env.example` → `.env.local` (or set these in your host's dashboard). The first one configured wins:

1. **`VITE_CONTACT_ENDPOINT`**: your own backend. The form `POST`s JSON:
   `{ name, email, phone, company, projectType, description, budget, timeline, source, submittedAt }`.
   Return any 2xx on success. On error, return `{ "message": "…" }` and the visitor sees that message.
2. **`VITE_WEB3FORMS_KEY`**: no backend needed. Create a free key at web3forms.com and submissions arrive in your inbox.
3. **Fallback**: if neither is set but `site.email` is, the form opens the visitor's mail app with the inquiry pre-filled.

The form includes validation, loading/success/error states, duplicate-submit protection, a honeypot spam field, and a 15 s timeout. Service cards' "Discuss Your Project" links pre-select the matching project type.

`VITE_SITE_URL=https://yourdomain.com` makes the canonical and Open Graph URLs absolute (required for link previews on social platforms).

## Deploying
Static build in `dist/`. SPA fallbacks are included for Netlify (`public/_redirects`) and Vercel (`vercel.json`). On other hosts, rewrite unknown paths to `/index.html`.

## Structure
```
src/
  components/   UI primitives, navbar, footer, form, device frames + coded previews (mockups/)
  sections/     Home page sections (Hero, About, Services, Projects, Process, TechStack, WhyMe, Contact)
  pages/        Home, ProjectDetail, NotFound
  data/         ← edit these
  hooks/        theme, active section, page meta
  lib/          contact delivery
  styles/       design tokens (dark + light) and base styles
  types/
```
