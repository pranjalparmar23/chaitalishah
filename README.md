# Chaittali Shahh · Portfolio

The personal brand website of **Chaittali Shahh**, founder of **Right Brainy Tots®** and creator of a 7-pillar framework that turns 15 minutes a day into whole-child brain development for children, parents and educators.

Chaittali holds an MBA in HR and has worked in brain development for 6+ years. She has trained 1,000+ children, is an Executive Member of the Memory Sports Federation of India, and has served as an Official Arbiter at the World Memory Championship (2023 to 2025) and the National Memory Championship (2024 to 2026). The site tells her story, shows her work, and invites parents to book a free 30-minute clarity call.

The design is calm and sage green: soft ivory pages, olive cards, serif headings (Fraunces) and clean body text (Manrope).

## What is on the site

| Page | What it shows |
| --- | --- |
| **Home** | Hero with the seven pillar nodes around Chaittali's photo, headline stats (6+ years, 1,000+ kids, 30+ videos), the 15-minute daily ritual, her vision, a preview of the series, reviews and a call to action |
| **About** | Her story from "confused new mom" to brain coach, the guiding values, and the Brain Carnival for Nagher Samaj |
| **Series** | A selector for the Brain Development and 0-9 Months series; each shows its first video as a large card and the rest as small cards, and every video has a page with its summary, tags, description and takeaways |
| **Reviews** | What parents and students say |
| **Achievements** | Federation role, world and national championship arbiter work, certifications and milestones |
| **Chat assistant** | A scripted sage-green chatbot that answers common questions from facts already on the site. It uses no live AI and never invents fees or dates. It points people to the free call instead |

## Tech stack

- [React 19](https://react.dev) with [React Router](https://reactrouter.com) (clean addresses such as `/about`; the build writes a real HTML file for every page, so it works on static hosting)
- [Vite](https://vite.dev) for dev server and build
- Plain CSS with design tokens, no UI framework
- [Vitest](https://vitest.dev) for unit tests, [ESLint](https://eslint.org) for linting
- GitHub Actions for CI, GitHub Pages for hosting

## Run it locally

You need Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other commands:

```bash
npm run lint       # ESLint
npm test           # Vitest
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

## Where things live

| What | Where |
| --- | --- |
| All copy, stats, series videos (summaries and takeaways in `src/data/series.js`), reviews, achievements, social links | `src/data/content.js` |
| Booking link (`BOOK_URL`) | `src/data/content.js` |
| Colours, fonts, layout (tokens at the top) | `src/styles.css` |
| Pages | `src/pages/` |
| Shared components | `src/components/` |
| Chatbot questions and answers | `src/chatbot/intents.js` and `src/components/ChatAnswers.jsx` |
| Photos | `src/assets/` |

To change wording, a link or a stat, edit `src/data/content.js`. Every "free 30-min call" button uses `BOOK_URL`, which points to Chaittali's Calendly page.

## Branches and release flow

| Branch | Purpose |
| --- | --- |
| `dev` | Day-to-day development. All new work lands here |
| `test` | Testing and review of what is about to ship |
| `main` | Production. Default branch. Deploys automatically |

Work moves one way: **dev → test → main**, each step through a pull request. Nothing is committed straight to `main`.

## CI/CD

- `.github/workflows/ci.yml` runs on every pull request and every push to `dev`, `test` and `main`: install, lint, unit tests, build.
- `.github/workflows/deploy.yml` runs only on pushes to `main` (or manually) and publishes the site to GitHub Pages.

One-time GitHub settings:

1. **Settings → Pages → Source: GitHub Actions** (needed before the first deploy).
2. **Settings → Branches:** protect `main` and `test`, require pull requests and the "Lint, test and build" check.

Once deployed, the site is at `https://<github-user>.github.io/chaitalishah/`.

### Moving the site to its own domain
The site can be served from a custom domain (for example `chaittalishahh.com`) instead of the github.io address:
1. In the domain's DNS, point the apex at GitHub Pages (four `A` records) and `www` at `<github-user>.github.io` (a `CNAME`).
2. Set the repository variable `SITE_BASE` to `/` so the build uses root-relative paths (the default is `/<repo-name>/`).
3. Set the custom domain in Settings > Pages (or the Pages API), re-run the "Deploy to production" workflow and turn on "Enforce HTTPS" once the certificate is ready.
The site uses clean addresses (`/about`, `/series/brain/3`). `npm run build` runs `scripts/prerender.mjs` after Vite: it writes a real HTML file for every address, each with its own title, description, canonical address, social preview tags and structured data, plus `sitemap.xml` and `404.html`. That is why GitHub Pages needs no rewrite rules and search engines see the right tags. Old links in the form `#/about` are turned into `/about` when the page opens.

Search text for each page lives in `src/data/seo.js` (pages) and `src/lib/meta.js` (series and video pages, structured data). Static files (`robots.txt`, the social preview `og-image.jpg`, favicon) are in `public/`.

## License

See [LICENSE](LICENSE).

## Photo credits

The five roadmap pictures on the About page (`src/assets/roadmap/`) come from Chaittali's own Conscious Creation Hub site (consciouscreationhub.lovable.app), resized for the web: an expecting mother, a sleeping newborn, a baby with their mother, a smiling child and a parent reading with a child.
