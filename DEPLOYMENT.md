# Production reliability and deployment policy

## Live service
- Production URL: https://satvikki.pages.dev
- Hosting: Cloudflare Pages static hosting. The storefront does not require an always-running application server.
- Keep the last known-good deployment live unless a replacement has passed build and smoke tests.
- Do not make speculative production changes or deploy an incomplete build.

## Uptime monitoring
- GitHub Actions checks the production homepage once daily and can also be started manually.
- The check has a 15-second request timeout and verifies that the homepage returns successful HTML containing the Satvikki brand marker.
- Promotional video and individual images are not part of the uptime check; an optional media asset must not mark the whole storefront as unavailable.
- GitHub notification delivery depends on the repository owner's notification settings. A failed run should be investigated rather than repeatedly rerun without reviewing its logs.

## Deployment safety
- Production is connected to the main branch. Preview deployments are disabled.
- The current Pages build command is `bash scripts/build.sh`, which retrieves the existing homepage and promotional video from the live Pages deployment. This is a fragile source dependency, not a permanent source-of-truth arrangement.
- The complete original storefront source and media are not yet stored in this repository. Do not replace the working production deployment until the approved source files are safely committed and a clean build has passed.
- The current build script is fail-closed: if the source snapshot cannot be retrieved or fails validation, the build must stop rather than publish an incomplete site.
- Before changing production build settings, restore the full source tree, validate the homepage and ordering links, and confirm the resulting deployment is healthy.
