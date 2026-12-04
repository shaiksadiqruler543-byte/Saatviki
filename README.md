# Satvikki storefront

This repository is the source of truth for the Satvikki customer-facing static storefront.

## Production and safety
- Cloudflare Pages production deploys only from `main`.
- Preview deployments are enabled for non-production branches; preview changes do not replace production.
- The storefront is static HTML. No customer database, payment gateway, seller login, or order-management backend is connected.
- Orders are enquiries handed off to Satvikki through WhatsApp. The approved storefront does not collect customer name, phone, PIN code, or delivery address in the website.
- Prices, stock, delivery fees, payment acceptance, and return terms must be confirmed by Satvikki before an order is accepted.
- Security headers are defined in `_headers`.

## Source migration
- `index.html` is the approved privacy-safe storefront snapshot recovered from the project library.
- The promotional MP4 is imported from the last known-good public deployment by a one-time GitHub Actions workflow, with SHA-256 verification.
- Once the video is committed, the production build must use only local repository files. No production build may download its own source from the live site.

## Build
Run `npm run build`. The build validates the approved homepage, media integrity, and required privacy notice, then stages static assets in `dist/`.

## Release rule
Do not merge or deploy a storefront change until the GitHub build check and Cloudflare preview deployment both succeed and the customer-facing flow has been manually reviewed.
