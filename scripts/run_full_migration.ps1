# Migración completa: copia medios + ETL + validación
# Ejecutar desde la carpeta scripts/ con venv activado.
# Requiere una copia del legado accesible vía DB_* (solo migración; destino operativo = Sanity).

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Test-Path ".\venv\Scripts\Activate.ps1")) {
    Write-Host "Crea el venv primero: python -m venv venv && .\venv\Scripts\Activate.ps1 && pip install -r requirements.txt"
    exit 1
}

.\venv\Scripts\Activate.ps1

if (-not (Test-Path ".\.env")) {
    Write-Host "Falta scripts\.env — copia desde .env.example y configura DB + LARAVEL_ROOT"
    exit 1
}

Write-Host "==> copy_storage_assets.py"
python copy_storage_assets.py
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "==> migrate.py"
python migrate.py
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "==> build_public_data.py (public/data/*.json para modo local)"
python build_public_data.py
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "==> validate_migration.py"
python validate_migration.py
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "Listo. Revisa scripts\output\"
