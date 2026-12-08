# Aidford website
Public GitHub Pages site. All browser demos are deliberately synthetic, offline and non-executing.
## Documentation
Each product owns docs/PUBLIC.md. Run python sync_docs.py with authorized gh CLI access, inspect the generated changes, then commit and push. Only explicitly curated public files are fetched, even from private repos; HTML is escaped. Never put internal or personal data in PUBLIC.md. No credential is shipped to browsers. No automatic private repository access from GitHub Actions.
## Deployment
GitHub Pages publishes the main branch root. No dependencies, build system or paid hosting needed.

## Interactive OS playground
The landing page is a shared in-memory browser model across four fictional devices and six products. Commands are parsed deterministically (not sent to an LLM); device actions, model routing and engineering integration are illustrative. The checkout fixture actually executes three JavaScript checks. Run browser-smoke.cjs on the development machine to exercise the story and state transitions.

## Research-led landing page (v3)
Audience: builders using multiple AI agents and devices. Promise: Never restart the task. The hero describes the pain (repeated context, switching machines, uncertain completion); the guided comparison illustrates how a persistent task contract helps. Counters are explicitly scripted scenario counts, not benchmark results. Eight executable browser tests compare original, incomplete and reviewed checkout fixtures. The companion window demonstrates actual same-origin localStorage synchronization, including reload and approval; it is not cross-device networking. Device orchestration is separately marked as a vision simulation, and the previous product playground remains at playground.html. The feedback choice is local-only; visitors may voluntarily create a GitHub issue. No analytics or live backend.
Checks: landing-smoke.cjs, companion-smoke.cjs, browser-smoke.cjs (development machine with Edge and Playwright).

## Kotyk interactive landing
The main landing (index.html) recreates the approved Kotyk design with the illustrated mascot, live browser-side pizza and maintenance calculations, a virtual phone sequence, note-to-calculator template builder, persistent preference profiles, shared demo device state and a deterministic chat. Device actions and phone screens are simulations; no real AI, Android, bank, messaging or home integrations run on the public site. The sample data is illustrative. No private data is transmitted. The previous landing is preserved at personal-preview.html and the engineering playground at playground.html.
Run node kotyk-live-smoke.cjs for the new responsive browser checks. The earlier landing and companion tests now target personal-preview.html.

## Connect homepage
The root landing offers EN/UK/RU interactive fixture-based demos, including test downloads, approval/rejection, diagnostic examples and browser-local preferences. Proposed prices are not live subscriptions. The previous Kotyk landing is preserved at living-demo.html. Run node connect-smoke.cjs for browser checks.

## Hands homepage
The root landing (index.html with assets/hands.css, assets/hands.js and assets/hands-i18n.js) shows five scripted scenario chains on a phone mock-up and one end-to-end chain with the board and Aidford Code. Everything is a scripted demonstration in the browser: no AI, device, home, phone or messaging integration runs on the public site, and some of the shown chains are still in development. Proposed prices are not live subscriptions.
Languages: English, Ukrainian and French are offered in the switcher and picked from the browser's language list (first match, English otherwise); the visitor's own choice is kept in localStorage. Russian texts stay in the dictionary but are not listed and never picked automatically; they open only with ?lang=ru. All texts live in assets/hands-i18n.js and every language must keep the same shape.
There is no build step: the page markup sits in template elements in index.html and is rendered by the small runtime in assets/hands.js. Bump the ?v= suffix on the three asset links when those files change. The previous Connect homepage is preserved at connect.html. Run node hands-smoke.cjs for the browser checks; connect-smoke.cjs now targets connect.html.

## Static tests and CI
`python -m pytest -q tests` checks the homepage without a browser (standard library only): every language in assets/hands-i18n.js has the same shape, local files the homepage links exist, no external scripts or stylesheets, and CNAME is aidford.com. GitHub Actions runs them on every push and pull request (.github/workflows/tests.yml). The Aidford autopilot works on this repository through these Python tests: new acceptance tests go under tests/.
