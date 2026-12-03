# Satvikki website deployment

This repository controls the Cloudflare Pages deployment for the customer-facing Satvikki storefront.

## Safety design

- Production deploys only from the `main` branch.
- The Pages build downloads the exact static homepage and promotional video from the immutable deployment `72d7bc18`, which the owner confirmed opens correctly.
- The build fails closed if either source file is missing, unexpectedly small, or not a valid MP4; it also verifies the Satvikki page title and video reference.
- The output is static files only; no Pages Functions or Worker routing are needed.
- GitHub Actions validates builds and checks the live homepage and promo video every 15 minutes.

## Source-of-truth migration

The approved V15 package is preserved in the owner's ChatGPT Library. This repository currently uses the immutable working Pages deployment as a protected source snapshot because the complete binary package has not yet been imported into Git. Before retiring that deployment, move the complete approved HTML and video assets into this repository and pin their checksums.
