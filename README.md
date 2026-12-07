# Deepak Bhavsar: Portfolio v3

Personal portfolio for an AI Engineer working on LLM apps, RAG, agents and NL → SQL, with a blockchain background.
It is a fully static site: no server or database, and it can be hosted free anywhere.

## Stack

| | |
|---|---|
| Framework | [Astro](https://astro.build): static HTML output, only the JS you write is shipped |
| Styling | Tailwind CSS v4, with CSS variables for the dark / light themes |
| Motion | GSAP + ScrollTrigger + SplitText, Lenis smooth scroll |
| Fonts | Geist, Geist Mono and Instrument Serif, self-hosted via Fontsource (no Google Fonts request) |
| Contact | [Web3Forms](https://web3forms.com) (free); falls back to `mailto:` if no key is set |

## Effects and techniques used

- **Hero**: masked line-by-line text reveal (SplitText), plus an interactive canvas network. Nodes are pulled toward the cursor and accent "packets" travel along the links. The canvas pauses when off-screen or when the tab is hidden.
- **Hero scroll-out**: the hero scales down and fades as you scroll; the canvas moves at a parallax rate.
- **Velocity marquee**: speeds up, reverses and skews with your scroll speed.
- **Scrubbed paragraph**: each word of the About text lights up as you scroll.
- **Pinned horizontal scroll** for project cards on desktop, with cards that tilt as they cross the screen (`containerAnimation`). On mobile they stack vertically.
- **Self-drawing timeline** for experience, with count-up stats.
- **Theme toggle** that reveals the new theme as a circle from the button (View Transitions API), with no flash of the wrong theme on load.
- **Scroll progress bar** in pure CSS (`animation-timeline: scroll()`), no JS.
- **Command palette** (`Ctrl/⌘ + K`): jump to sections, switch theme, copy email, download the résumé.
- Custom cursor, magnetic buttons, cursor-following spotlight on cards, SVG grain overlay, and a live IST clock in the footer.
- **Accessibility**: all motion is turned off under `prefers-reduced-motion`; content is visible without JS; skip link, focus rings, keyboard-friendly palette and menu.
- **SEO**: keyword-targeted title and description, canonical URL, Open Graph + Twitter cards with a share image (`public/og.png`), JSON-LD `@graph` (Person + ProfilePage + WebSite, with employer, skills, credentials and social profiles), a generated `robots.txt` that points to the sitemap, a deduplicated sitemap, a web manifest and an Apple touch icon. The 404 page is `noindex`.
- **LLM visibility**: [`/llms.txt`](https://llmstxt.org) (short Markdown index) and `/llms-full.txt` (the whole profile in one Markdown file), both linked from the page `<head>`. `robots.txt` explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others). All three files are generated from `src/data/site.ts` at build time, so they never go stale. SEO metadata lives in the `SEO` block of that file.

## Edit content

All text lives in **[`src/data/site.ts`](src/data/site.ts)**: profile, projects, experience, skills, awards.
Social links with an empty `href` are hidden.

### Résumé PDF

The downloadable résumé (`public/Deepak-Bhavsar-Resume.pdf`) is generated from **[`resume/resume.html`](resume/resume.html)**.
Edit that file, then regenerate the PDF with your local Chrome or Edge:

```bash
npm run resume    # writes public/Deepak-Bhavsar-Resume.pdf (2 pages, A4, selectable text for ATS)
```

Set `CHROME_PATH` if your browser is installed somewhere unusual. Commit the regenerated PDF; the deploy just copies it.

## Run locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serve the built site
```

## Contact form (optional, free)

1. Go to <https://web3forms.com>, enter your email and copy the access key it sends you.
2. Local: create `.env` with `PUBLIC_WEB3FORMS_KEY=your-key`.
3. GitHub Pages: repo **Settings → Secrets and variables → Actions → Variables** → add `PUBLIC_WEB3FORMS_KEY`.

The key is meant to be public, so it's fine in client code. Without one, the form opens the visitor's email app instead.

## Deploy (all free)

**GitHub Pages** (already set up): `.github/workflows/deploy.yml` builds and deploys on every push to `master`.
In the repo, go to **Settings → Pages → Source** and choose **GitHub Actions**.
The site will be at `https://deepakbhavsar43.github.io/resume-website/`.

**Netlify / Vercel / Cloudflare Pages**: import the repo. Build command `npm run build`, output folder `dist`.
No base path is needed. Set `SITE_URL` to your final URL so canonical and OG links are correct.

**Custom domain**: set `SITE_URL=https://yourdomain.com` and `BASE_PATH=/`.
