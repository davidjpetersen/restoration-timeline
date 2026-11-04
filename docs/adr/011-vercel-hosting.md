# ADR 011: Host the SPA on Vercel

Status: Accepted (M0)

## Decision

Deploy the Vite SPA (`web/`) on Vercel through its Git integration. Every pull request gets a preview URL; production deploys from `main`. `web/vercel.json` rewrites unknown paths to `/index.html` so deep links (ADR 001) work, while static assets, the service worker and the manifest are served as files.

## Consequences

- HTTPS preview URLs are what make "Add to Home Screen" testable on a real iPad.
- Vercel's free tier restricts commercial use; revisit if the app becomes a paid product.
- No deploy step lives in GitHub Actions; CI only verifies.
- Swapping hosts later (Cloudflare Pages, Netlify) means re-creating one config file.
