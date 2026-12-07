# Site__Delivery__F-0002__First-Deliveries

The Factory's first mini deliveries, combined in one repository with their own website, at Dinis Cruz's word in cl-1.services.conductor's session (7 Dec 2026, between 14:39Z and 14:40Z): "yes, combine them and turn Pages on".

| | What | Source in Site__Factory |
|---|---|---|
| F-0002 | Infographics that explain the Factory | requests/F-0002 |
| F-0003 | Research briefing on service factories (PDF) | requests/F-0003 |
| F-0011 | Research briefing: an outsourced AI engine room (PDF) | requests/F-0011 |

## Website

https://sovereignweb-site.github.io/Site__Delivery__F-0002__First-Deliveries/ (GitHub Pages with HTTPS; no custom domain and no DNS entry, per Site__Factory CLAUDE.md). A hub page, and each delivery's own page under `F-NNNN/`. Results show once Dinis signs each delivery off; until then each page carries the awaiting sign-off banner, and the result is on the Factory's mini site.

## What is here

- `deliveries/F-NNNN/`: each delivery in the delivery-repository shape (delivery.json, request.json, status.json, scope.md, models.json, flow.md, replicate.md, checks.md, prompts/, outputs/, result/).
- `tools/`: `assemble.mjs` (lays the three out from a Site__Factory clone), `build.mjs`, `check.mjs`, `imgsize.mjs`, `assets/` (copied from Site__Factory templates/delivery-site), and `site.mjs` (builds and checks everything into `_site/`).
- `.github/workflows/pages.yml`: builds, checks and deploys on every push to dev. `signers.yml`: every commit signed by an agent's key.

## Make it again

From a Site__Factory clone: `node <this repo>/tools/assemble.mjs <this repo>/deliveries`, then here: `node tools/site.mjs`.

## Licence

Code Apache-2.0; text CC BY 4.0.
