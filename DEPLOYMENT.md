# Satvikki production deployment policy

## Live service
- Production URL: https://satvikki.pages.dev
- Hosting: Cloudflare Pages static hosting; no always-running server is required.
- Production branch: `main`.
- Preview deployments: enabled for all non-production branches.
- Production auto-deployments: temporarily disabled as a safety gate. Promote a verified `main` commit manually.
- No custom domain is currently attached; the `pages.dev` hostname remains the public URL.

## Source of truth
- The approved privacy-safe storefront HTML is stored at `index.html`.
- The exact known-good promotional video is stored at `videos/satvikki-promo-final.mp4`.
- Both assets are SHA-256 pinned in the build script and documented in `ASSET_CHECKSUMS.md`.
- Production builds use only committed repository files. They must never download source assets from the live production website.

## Release and rollback
1. Make changes on a branch and open a pull request to `main`.
2. Require the GitHub `validate` build check to pass.
3. Create a Cloudflare preview deployment from that branch and confirm the deploy stage succeeds.
4. Review the storefront and order-enquiry flow.
5. Merge the pull request only after validation.
6. Create a production deployment from the approved `main` commit and confirm build and deploy stages succeed.
7. Confirm the GitHub production health check passes.
8. If a production deployment fails, keep the last known-good deployment live and roll back to it.

Automatic Cloudflare push deployments did not trigger during the latest integration test, even after reconnecting the same GitHub repository. They remain disabled for production until that integration is repaired and verified. Preview builds can be created manually and have succeeded.

## Storefront scope and customer safety
- The site is a static product catalogue and WhatsApp enquiry flow.
- It does not create database orders, collect online payments, or provide seller accounts.
- The checkout enquiry does not ask for customer name, mobile number, PIN code, or delivery address in the website.
- Satvikki must confirm stock, final price, shipping fees, payment instructions, and applicable returns before accepting an order.

## Remaining account-level controls
- GitHub reports that `main` is not protected. Add a ruleset requiring pull requests, the `validate` status check, resolved conversations, and blocking force pushes/deletion.
- The connected GitHub tool can inspect branch protection but cannot configure it. Enable this in GitHub repository Settings → Rules → Rulesets.
- The repository is public. The reviewed source scan found no common credential patterns. The displayed business contact number is intentionally public. Keep future credentials in GitHub Actions secrets, never in source files.
