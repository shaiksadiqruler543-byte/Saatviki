# Satvikki website deployment

This repository controls the Cloudflare Pages deployment for the customer-facing Satvikki storefront.

## Safety design

- Production deploys only from the `main` branch.
- The Pages build stages the existing homepage and promotional video from the known-good live deployment. The build fails closed if either source asset is missing, unexpectedly small, or invalid.
- GitHub Actions validates builds on pushes and pull requests.
- A separate production health check runs once daily and can be started manually. It checks only the live homepage response and Satvikki brand marker.
- The output is static files only; no Pages Functions or Worker routing are needed.

## Source-of-truth migration

The approved storefront package is preserved outside this repository. This repository currently uses the existing working Pages deployment as a source snapshot because the complete approved HTML and video package has not yet been imported into Git. Before retiring that deployment, move the complete approved HTML and video assets into this repository and pin their checksums.
