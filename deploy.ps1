# Vercel deployment script for MAURIGRAMME (PowerShell).
#
# Never hardcode $VercelToken or $ProjectId here (security-audit.md) — a
# previous version of this file did, and a token committed to a repo (or
# even left sitting in a working directory that later gets `git add -A`'d)
# is a credential leak. Both are read from the environment instead; set
# them in your shell or CI secret store before running this script.

if (-not $env:VERCEL_TOKEN) {
    Write-Host "Set VERCEL_TOKEN in your environment before running this script." -ForegroundColor Red
    exit 1
}
if (-not $env:VERCEL_PROJECT_ID) {
    Write-Host "Set VERCEL_PROJECT_ID in your environment before running this script." -ForegroundColor Red
    exit 1
}

Write-Host "Building project..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed." -ForegroundColor Red
    exit 1
}

Write-Host "Deploying to Vercel..." -ForegroundColor Yellow
npx vercel deploy --prod --token $env:VERCEL_TOKEN --project-id $env:VERCEL_PROJECT_ID

if ($LASTEXITCODE -eq 0) {
    Write-Host "Deployment complete." -ForegroundColor Green
    Write-Host "Next: confirm DATABASE_URL, AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD," -ForegroundColor Cyan
    Write-Host "NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_WHATSAPP_NUMBER are set in the" -ForegroundColor Cyan
    Write-Host "Vercel dashboard's Environment Variables for this project." -ForegroundColor Cyan
} else {
    Write-Host "Deployment failed." -ForegroundColor Red
}
