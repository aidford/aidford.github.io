# Aidford website
Public GitHub Pages site. All browser demos are deliberately synthetic, offline and non-executing.
## Documentation
Each product owns docs/PUBLIC.md. Run python sync_docs.py with authorized gh CLI access, inspect the generated changes, then commit and push. Only explicitly curated public files are fetched, even from private repos; HTML is escaped. Never put internal or personal data in PUBLIC.md. No credential is shipped to browsers. No automatic private repository access from GitHub Actions.
## Deployment
GitHub Pages publishes the main branch root. No dependencies, build system or paid hosting needed.

## Interactive OS playground
The landing page is a shared in-memory browser model across four fictional devices and six products. Commands are parsed deterministically (not sent to an LLM); device actions, model routing and engineering integration are illustrative. The checkout fixture actually executes three JavaScript checks. Run browser-smoke.cjs on the development machine to exercise the story and state transitions.
