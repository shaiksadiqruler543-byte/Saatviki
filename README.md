# Satvikki storefront

This repository is the source of truth for the Satvikki customer-facing static storefront.

## Production and safety
- Cloudflare Pages production releases are promoted manually from `main` after validation.
- Preview deployments are enabled for non-production branches; preview changes do not replace production.
- Automatic production deployments are temporarily disabled until GitHub branch protection and the Cloudflare push trigger are verified.
- The site is static HTML. No customer database, payment gateway, seller login, or order-management backend is connected.
- Orders are enquiries handed off to Satvikki through WhatsApp. The approved storefront does not collect customer name, phone, PIN code, or delivery address in the website.
- Prices, stock, delivery fees, payment acceptance, and return terms must be confirmed by Satvikki before an order is accepted.
- Security headers are defined in `_headers`.

## Source of truth
- `index.html` is the approved privacy-safe storefront.
- `videos/satvikki-promo-final.mp4` is the verified promotional film.
- Both assets are stored in Git and protected by SHA-256 checks in `scripts/build.sh`.
- The production build uses only local repository files; it has no dependency on the live website as a source.

## Build
Run `npm run build`. The build verifies both approved assets and stages the static site in `dist/`.

## Release rule
Do not merge or deploy a storefront change until the GitHub build check and Cloudflare preview deployment both succeed and the customer-facing flow has been manually reviewed.
