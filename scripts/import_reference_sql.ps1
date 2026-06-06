# Importa COMPLEMENTARY_DATA/admin_conta_blog.sql usando scripts/.env
# Uso: .\import_reference_sql.ps1   o   .\import_reference_sql.ps1 -Force

param([switch]$Force)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Test-Path ".\venv\Scripts\Activate.ps1")) {
    Write-Host "Crea el venv primero: python -m venv venv && .\venv\Scripts\Activate.ps1 && pip install -r requirements.txt"
    exit 1
}

if (-not (Test-Path ".\.env")) {
    Write-Host "Falta scripts\.env — copia desde .env.example y configura DB_* y LARAVEL_ROOT"
    exit 1
}

.\venv\Scripts\Activate.ps1
if ($Force) {
    python import_reference_sql.py --force
} else {
    python import_reference_sql.py
}
exit $LASTEXITCODE
