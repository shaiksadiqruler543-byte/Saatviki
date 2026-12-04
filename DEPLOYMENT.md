# Satvikki production deployment policy

## Live service
- Production URL: https://satvikki.pages.dev
- Hosting: Cloudflare Pages static hosting; no always-running server is required.
- Production branch: `main`.
- Preview deployments: enabled for non-production branches.
- No custom domain is currently attached; the `pages.dev` hostname remains the public URL.

## Source of truth
- The approved privacy-safe storefront HTML is stored at `index.html`.
- The exact known-good promotional video is stored at `videos/satvikki-promo-final.mp4`.
- Both assets are SHA-256 pinned in the build script and documented in `ASSET_CHECKSUMS.md`.
- Production builds use only committed repository files. They must never download source assets from the live production website.

## Build and release
- Cloudflare Pages runs `bash scripts/build.sh` and publishes `dist/`.
- GitHub Actions validates builds on pushes to `main` and pull requests targeting `main`.
- A separate GitHub Actions production health check runs daily and can be started manually.
- Do not merge a storefront change until GitHub validation and the Cloudflare preview both pass and the customer-facing flow has been reviewed.
- Keep the last known-good production deployment live if any build or preview check fails.

## Storefront scope and customer safety
- The site is a static product catalogue and WhatsApp enquiry flow.
- It does not create database orders, collect online payments, or provide seller accounts.
- The checkout enquiry does not ask for customer name, mobile number, PIN code, or delivery address in the website.
- Satvikki must confirm stock, final price, shipping fees, payment instructions, and applicable returns before accepting an order.

## Remaining account-level controls
- The repository's `main` branch is currently reported as unprotected. Enable a GitHub ruleset/branch protection requiring pull requests, the `validate` status check, resolved conversations, and no force pushes or deletion.
- The GitHub connector available to this project can inspect protection settings but cannot create them. This account-level change must be made in GitHub repository settings.
- The repository is public. The reviewed storefront and scripts contain no detected credential patterns; the business contact number is intentionally displayed on the public site. Keep all future credentials in GitHub Actions secrets, never in source files.
