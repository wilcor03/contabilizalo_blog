# Datos estáticos del blog (solo desarrollo / preview)

**Plan v2:** en producción el contenido está en **Sanity**; esta carpeta no sustituye el Content Lake.

Sirve para `NEXT_PUBLIC_BLOG_DATA_SOURCE=local`: JSON con el mismo shape que espera el front desde GROQ.

Esta carpeta se rellena con una de estas opciones:

1. **`python migrate_from_sql.py`** (recomendado en local): lee el `.sql` sin MySQL y escribe `posts.json` + `categories.json`.
2. `python migrate.py` + `python build_public_data.py` (si usas MySQL para el ETL clásico).

En la raíz del proyecto Next, en `.env.local`:

```env
NEXT_PUBLIC_BLOG_DATA_SOURCE=local
NEXT_PUBLIC_SITE_URL=http://localhost:3000
MEDIA_BASE_URL=http://localhost:3000/media
```

Los binarios (PDF, imágenes) deben estar en `public/media/` (script `copy_storage_assets.py`).
