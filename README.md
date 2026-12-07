# Abdul Rasheed — portfolio

A single-page portfolio built with Next.js 16 (App Router), React 19 and
Tailwind CSS 4. No database, no CMS, no API routes — every word on the page
comes from one file, so updating the site means editing text, not components.

---

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

**From the dashboard (easiest)**

1. Push this folder to a new GitHub repository.
2. Go to vercel.com → **Add New** → **Project** → import that repository.
3. Leave every setting as it is. Vercel detects Next.js on its own: framework
   Next.js, build command `next build`, output `.next`.
4. Click **Deploy**.

**From the terminal**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production
```

There are no environment variables to set.

---

## Change the content

Everything lives in **`lib/data.ts`** — name, intro, jobs, projects, skills,
education, certificates, contact details, and the section list used by the
side navigation. Nothing else needs touching for ordinary updates.

### Links still to fill in

Several entries ship with `url: ""` because I did not have the real address.
Paste a URL between the quotes and the link appears on the page by itself;
leave it empty and that item simply renders without a link.

- `site.links.github` and `site.links.linkedin`
- `site.links.resume` — put the PDF in `public/` and point at it, e.g.
  `"/Abdul_Rasheed_CV.pdf"`
- `url` on each of the five projects
- `url` on each certificate

## Change the look

- **Colours** — the six CSS variables at the top of `app/globals.css`, once for
  light and once for dark. Everything else reads from them.
- **Typefaces** — swap the two `@fontsource-variable/*` imports in
  `app/layout.tsx` and the matching `--font-display` / `--font-body` values in
  `app/globals.css`. Fonts are self-hosted from npm, so the site makes no
  request to Google and works offline.
- **Structure** — `components/Record.tsx` is the one layout primitive: a
  right-aligned gutter holding a date or field name, content beside it.

## Static export

Vercel does not need this, but for a static host like GitHub Pages:

```bash
EXPORT=true npm run build
```

The finished site lands in `out/`.

---

## What is in here

```
app/
  layout.tsx      fonts, metadata, no-flash theme script
  page.tsx        every section of the page
  globals.css     design tokens, base styles, the one animation
  icon.svg        favicon
components/
  Record.tsx      gutter + content primitive
  Section.tsx     section heading with its rule
  SideIndex.tsx   left-hand navigation with scroll tracking
  ThemeToggle.tsx light/dark switch, saved to localStorage
lib/
  data.ts         all site content
```

Accessibility and performance notes: the page is statically rendered, ships
roughly 2 kB of JavaScript for the theme toggle and scroll tracking, respects
`prefers-reduced-motion` and `prefers-color-scheme`, keeps visible keyboard
focus, and has a skip link.
