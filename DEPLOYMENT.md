# Production reliability and deployment policy

## Live service
- Production URL: https://satvikki.pages.dev
- Hosting: Cloudflare Pages static hosting. The storefront does not require an always-running application server.
- Keep the last known-good deployment live unless a replacement has passed build and smoke tests.
- Do not make speculative production changes or deploy an incomplete build.

## Uptime monitoring
- GitHub Actions runs the production health check every 15 minutes and can also be started manually.
- The check retries transient failures, applies request timeouts, verifies the homepage returns HTML containing the Satvikki brand, and samples up to 12 same-origin image URLs.
- The promotional video is optional and intentionally excluded from the storefront availability check. A missing video must not report the entire website as down.
- A failed scheduled workflow is visible in the repository Actions tab. GitHub notification delivery depends on the repository owner's notification settings.

## Deployment safety
- Production is connected to the main branch. Preview deployments are disabled.
- The current Pages build command is `bash scripts/build.sh`, which retrieves the original storefront snapshot from an earlier Pages deployment. This is a known fragile dependency and must be removed before treating the build pipeline as fully reliable.
- The current repository does not yet contain the complete original V15 storefront files. Do not replace the working production deployment until those source files are committed and a clean build has passed.
- The current build script is fail-closed: if the pinned source snapshot cannot be retrieved or fails validation, the build must stop rather than publish an incomplete site.
- Before changing production build settings, restore the full source tree, validate the homepage and ordering links, and confirm the resulting deployment is healthy.
