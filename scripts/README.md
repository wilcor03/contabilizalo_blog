# Scripts de migración — legado → **Sanity** (ETL) + medios

**Plan v2:** el contenido operativo vive en **Sanity**, no en MySQL. Los scripts leen una **copia temporal** del legado (`admin_conta_blog`) para generar NDJSON y, si quieres, JSON en `public/data/` solo para **previsualizar** sin Sanity (ver `doc/local-blog-data.md`).

## Orden recomendado (migración hacia Sanity)

1. **Entorno Python** (en la carpeta `scripts/`):

   ```powershell
   cd scripts
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   cp .env.example .env
   ```

2. **Editar `.env`**: credenciales hacia la **instancia donde está el legado** (solo ETL), más `LARAVEL_ROOT`, `NEXT_ROOT`, `CURRENT_SITE_URL`, `MEDIA_BASE_URL`.

3. **(Opcional)** Si aún no tienes el legado cargado en MySQL/MariaDB y solo quieres alimentar `migrate.py`: restaura el dump con `import_reference_sql.py` o con el cliente `mysql`. Esto **no** es “la base del blog v2”; es un paso de herramienta.

   ```powershell
   python import_reference_sql.py
   ```

   Con `--force` se hace `DROP DATABASE` + import de nuevo (destructivo).

4. **Copiar binarios** desde Laravel (`storage/` + `public/images/`) → Next `public/media/`:

   ```powershell
   python copy_storage_assets.py
   ```

5. **Exportar datos** (NDJSON + manifests + reescritura de enlaces `file-download` e imágenes):

   ```powershell
   python migrate.py
   ```

6. **Generar JSON para Next (solo preview sin Sanity)**:

   ```powershell
   python build_public_data.py
   ```

7. **Validar** slugs y HTML:

   ```powershell
   python validate_migration.py
   ```

8. **Todo en uno** (PowerShell) — no importa el `.sql`; asume legado ya accesible vía `DB_*` (paso 3 si aplica):

   ```powershell
   .\run_full_migration.ps1
   ```

Tras `migrate.py`, importa los NDJSON a tu dataset Sanity (ver `doc/migration-guide.md`).

## Archivos generados (`scripts/output/`)

| Archivo | Descripción |
|---------|-------------|
| `posts.ndjson` | Posts (NDJSON para Sanity); `slug.current` = MySQL `posts.slug`. |
| `authors.ndjson` / `categories.ndjson` | Autores y categorías (NDJSON). |
| `posts.json` / `categories.json` | Solo preview: `public/data/` tras `build_public_data.py` + `NEXT_PUBLIC_BLOG_DATA_SOURCE=local` (no reemplaza Sanity en prod). |
| `files_manifest.json` | Archivos + `post_ids` + `public_url` bajo `/media/`. |
| `images_manifest.json` | Imágenes de posts + `public_url`. |
| `slug_audit.json` | Slugs duplicados en MySQL (si existen). |
| `migration_report.json` | Resumen y errores. |
| `copy_storage_report.json` | Resultado de `copy_storage_assets.py`. |

## URLs y SEO

- Los artículos deben publicarse en Next con la misma ruta **`/{slug}`** que en Laravel.
- Las descargas pasan de `.../file-download/{id}` a **`{MEDIA_BASE_URL}/uploads/...`** según `files.path` + `encode_name`.
- Las imágenes del cuerpo pasan a **`{MEDIA_BASE_URL}/images/...`** (o la ruta relativa que venga en BD).

`MEDIA_BASE_URL` suele ser `{CURRENT_SITE_URL}/media` tras copiar archivos a `public/media/`.
