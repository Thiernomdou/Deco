# Script d'installation Supabase CLI
# Exécutez ce script avec: .\install-supabase.ps1

Write-Host "=== Installation Supabase CLI ===" -ForegroundColor Cyan

# Vérifier si Node.js est installé
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Node.js n'est pas installé!" -ForegroundColor Red
    Write-Host "Veuillez installer Node.js 18+ depuis https://nodejs.org" -ForegroundColor Yellow
    Write-Host "Après l'installation, redémarrez PowerShell et réessayez." -ForegroundColor Yellow
    exit 1
}

Write-Host "✓ Node.js trouvé: $(node --version)" -ForegroundColor Green
Write-Host "✓ npm trouvé: $(npm --version)" -ForegroundColor Green

# Installer Supabase CLI globalement
Write-Host "`nInstallation de Supabase CLI..." -ForegroundColor Cyan
npm install -g supabase

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Supabase CLI installé avec succès!" -ForegroundColor Green
    Write-Host "`nVersion installée:" -ForegroundColor Cyan
    supabase --version
    
    Write-Host "`n=== Prochaines étapes ===" -ForegroundColor Cyan
    Write-Host "1. Créez un compte sur https://supabase.com" -ForegroundColor Yellow
    Write-Host "2. Créez un nouveau projet" -ForegroundColor Yellow
    Write-Host "3. Exécutez le script SQL dans supabase/migrations/001_initial_schema.sql" -ForegroundColor Yellow
    Write-Host "4. Récupérez vos credentials dans Settings > API" -ForegroundColor Yellow
    Write-Host "5. Ajoutez-les dans votre fichier .env.local" -ForegroundColor Yellow
    Write-Host "`nOu pour une installation locale:" -ForegroundColor Cyan
    Write-Host "  supabase init" -ForegroundColor Yellow
    Write-Host "  supabase start" -ForegroundColor Yellow
} else {
    Write-Host "❌ Erreur lors de l'installation" -ForegroundColor Red
    exit 1
}

