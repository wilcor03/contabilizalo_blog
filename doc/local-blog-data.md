# Previsualización local sin Sanity (opcional)

> **No es el plan de arquitectura v2.** En producción el contenido debe vivir en **Sanity Content Lake** (ver [architecture.md](architecture.md) y [migration-guide.md](migration-guide.md)). Esta guía sirve solo para **desarrollo**: servir posts/categorías desde JSON estático en `public/data/` con `NEXT_PUBLIC_BLOG_DATA_SOURCE=local`, sin proyecto Sanity ni dataset.

El shape del JSON replica lo que el front espera de GROQ para poder maquetar y probar rutas; el flujo oficial sigue siendo **NDJSON → import a Sanity → GROQ**.

---

## 1. Clon Laravel (`contabilizalo_laravel_v1.0.0`)

Ruta de ejemplo:

`C:\Users\USUARIO\Documents\develop\me\contabilizalo_laravel_v1.0.0`

### Tag `v1.0.0`

Si al hacer `git checkout v1.0.0` dice que no existe el tag, en el **repo remoto** donde creaste el tag hay que traerlo:

```powershell
cd C:\Users\USUARIO\Documents\develop\me\contabilizalo_laravel_v1.0.0
git fetch origin --tags
git checkout v1.0.0
```

Si aún no existe en remoto, puedes seguir en `master` si ahí ya está el dump y `storage/`.

---

## 2. Origen temporal para `migrate.py` (solo migración)

`migrate.py` **lee** MySQL/MariaDB; no define la “base de datos del blog v2”. Es una herramienta de extracción sobre una copia del legado.

Dump típico en el clon:

`COMPLEMENTARY_DATA\admin_conta_blog.sql`

Si necesitas **restaurar** ese dump en un servidor MySQL local **solo para ejecutar el ETL**:

- Opción script: `scripts/import_reference_sql.py` (ver `scripts/README.md`)
- Opción manual: cliente `mysql` + `CREATE DATABASE` + import del `.sql`

Las **categorías** incluyen `slug` en la tabla `categories`; el ETL lo lleva a `categories.ndjson` y, si corres `build_public_data.py`, a `public/data/categories.json` (`/categoria/{slug}`).

---

## 3. Configurar `scripts/.env`

En `main_project\scripts\.env` (copiar desde `.env.example`):

- `DB_*` → instancia donde está **solo** la copia legada para el ETL.
- `LARAVEL_ROOT` = clon Laravel (`storage\`, dump).
- `NEXT_ROOT` = este repo Next (`main_project`).
- `CURRENT_SITE_URL` / `MEDIA_BASE_URL` (en local: `http://localhost:3000` y `http://localhost:3000/media`).

---

## 4. Pipeline hacia `public/data/` (opcional)

```powershell
cd C:\Users\USUARIO\Documents\develop\me\main_project\scripts
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
.\run_full_migration.ps1
```

Eso hace: copia de medios → `migrate.py` → `build_public_data.py` → validación.

---

## 5. Arrancar Next en modo local

En `main_project\.env.local`:

```env
NEXT_PUBLIC_BLOG_DATA_SOURCE=local
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Reinicia `npm run dev`.

---

## 6. Medios (`storage` / `public/images`)

`copy_storage_assets.py` copia desde `LARAVEL_ROOT\storage` y `LARAVEL_ROOT\public`. Si el clon no trae `public\images`, cópiala desde backup o servidor v1.
