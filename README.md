# Satvikki website deployment

This repository is the deployment control plane for the approved Satvikki V15 static storefront.

## Safety design

- Cloudflare Pages builds from the `main` branch.
- The build downloads the currently approved, immutable V15 homepage and promo video from the last known-good Pages deployment.
- SHA-256 checks and required-content checks run before the output is deployable. If the source is missing or changed unexpectedly, the build fails closed.
- No Pages Functions are required; the output is static files only.
- GitHub Actions checks the build on pushes and pull requests.
- A production health check runs every 15 minutes and checks the homepage and promo video.

## Important source note

The original approved V15 package is retained in the owner's ChatGPT Library. The build currently pins the exact verified artifacts from the immutable known-good deployment `72d7bc18`. Move the full binary assets into this repository or another versioned asset store before retiring that immutable deployment URL.
