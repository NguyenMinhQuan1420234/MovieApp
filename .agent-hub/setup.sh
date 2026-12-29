# Agent Hub runs this before an agent starts, so the agent can run every test.
set -euo pipefail
npm ci
npx playwright install --with-deps chromium
