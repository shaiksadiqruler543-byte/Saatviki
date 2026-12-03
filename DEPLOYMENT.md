# Production deployment policy

Only the `main` branch deploys to production. Cloudflare Pages runs `npm run build` and publishes `dist/` only after the pinned V15 HTML and promotional video pass SHA-256 integrity checks and required homepage-content checks. Preview deployments are disabled to avoid accidental public previews. The GitHub Actions production monitor checks the live homepage and promo video every 15 minutes.
