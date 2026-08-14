#!/bin/bash
# Vercel deployment script for MAURIGRAMME.
#
# Never hardcode VERCEL_TOKEN or PROJECT_ID here (security-audit.md) — a
# previous version of this file did, and a token committed to a repo (or
# even left sitting in a working directory that later gets `git add -A`'d)
# is a credential leak. Both are read from the environment instead; export
# them in your shell or CI secret store before running this script.

set -e

: "${VERCEL_TOKEN:?Set VERCEL_TOKEN in your environment before running this script}"
: "${VERCEL_PROJECT_ID:?Set VERCEL_PROJECT_ID in your environment before running this script}"

echo "Building project..."
npm run build

echo "Deploying to Vercel..."
npx vercel deploy --prod --token "$VERCEL_TOKEN" --project-id "$VERCEL_PROJECT_ID"

echo "Deployment complete."
echo "Next: confirm DATABASE_URL, AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD,"
echo "NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_WHATSAPP_NUMBER are set in the"
echo "Vercel dashboard's Environment Variables for this project."
