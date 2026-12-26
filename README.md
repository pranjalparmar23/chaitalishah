# Chaitali Shah · Portfolio

Website for Chaitali Shah, founder of the Right Brain Ritual Method (Right Brainy Tots®).
React + Vite, sage green design, scripted chatbot (no live AI).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm test
npm run build    # output in dist/
```

Node 20 or newer.

## Where things live

| What | Where |
| --- | --- |
| All copy, stats, reels, reviews, links | `src/data/content.js` |
| Booking link (`BOOK_URL`) | `src/data/content.js` |
| Colours, type, layout | `src/styles.css` (tokens at the top) |
| Pages | `src/pages/` (Home, About, Series, Episode, Achievements, Reviews) |
| Chatbot questions and answers | `src/chatbot/intents.js` and `src/components/ChatAnswers.jsx` |
| Photos | `src/assets/` |

The site uses hash routing (`/#/about`), so it works on static hosting with no server rules.

## Branches and release flow

| Branch | Purpose |
| --- | --- |
| `dev` | Day-to-day development. All new work lands here. |
| `test` | Testing and review of what is about to ship. |
| `main` | Production. Default branch. Deploys automatically. |

Work moves one way: **dev → test → main**, each step through a pull request.
Nothing is committed straight to `main`.

## CI/CD (GitHub Actions)

- `.github/workflows/ci.yml` runs on every pull request and every push to `dev`, `test` and `main`: install, lint, unit tests, build.
- `.github/workflows/deploy.yml` runs only on pushes to `main` (or manually) and publishes the built site to GitHub Pages.

### One-time GitHub settings

1. **Settings → Pages → Source: GitHub Actions** (needed before the first deploy).
2. **Settings → Branches**: protect `main` and `test`, require pull requests and the "Lint, test and build" check to pass.
3. Live URL once deployed: `https://<github-user>.github.io/chaitalishah/`
