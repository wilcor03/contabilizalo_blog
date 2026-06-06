# Guía de Migración ETL — Legado (MySQL) → Sanity

## Resumen

**Arquitectura v2 (plan):** la base de contenido del blog en producción es **Sanity**, no MySQL. Este documento describe la **migración única** desde el legado Laravel (`admin_conta_blog`), normalmente leyendo una **instancia MySQL/MariaDB temporal** donde hayas restaurado el dump — eso no implica que el sitio Next “use MySQL” en runtime.

El script `scripts/migrate.py` extrae los ~2,570 posts de esa copia, limpia el HTML, resuelve relaciones (imágenes, videos, archivos) y **reescribe enlaces** `file-download/{id}` e imágenes `/images/` hacia URLs bajo **`MEDIA_BASE_URL`** (por defecto `{CURRENT_SITE_URL}/media`).

Antes del ETL, **`copy_storage_assets.py`** copia los binarios desde `Laravel/storage` y `Laravel/public` hacia **`Next.js/public/media/`** para que el nuevo sitio pueda servirlos sin el backend PHP.

---

## Pre-requisitos

- Python 3.10 o superior instalado
- Una copia **importable** del legado: dump `.sql` restaurado en MySQL/MariaDB **solo para el ETL**, o acceso a la BD de producción v1 si ya existe (misma lectura puntual)
- Node.js instalado (para la CLI de Sanity)
- Cuenta en [Sanity.io](https://sanity.io) con un proyecto creado

---

## Paso 1 — Preparar el entorno Python

```bash
cd main_project/scripts

# Crear entorno virtual (recomendado)
python -m venv venv

# Activar en Windows
.\venv\Scripts\activate

# Activar en Mac/Linux
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt
```

---

## Paso 2 — Configurar credenciales

```bash
# En la carpeta scripts/
cp .env.example .env
```

Editar `scripts/.env` con los valores reales:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=admin_conta_blog
DB_USER=tu_usuario_mysql
DB_PASSWORD=tu_password

CURRENT_SITE_URL=https://contabilizalo.com
MEDIA_BASE_URL=https://contabilizalo.com/media

LARAVEL_ROOT=C:/ruta/completa/al/clon_laravel_v1
NEXT_ROOT=C:/ruta/completa/al/main_project

BATCH_SIZE=100
```

> **Importante:** No subas `scripts/.env` a Git (está en `.gitignore`).

> **Slugs:** `posts.ndjson` usa exactamente la columna `posts.slug` de MySQL (sin regenerar). Si está vacía, solo entonces se usa `post-{id}`. Revisa `output/slug_audit.json` si hay duplicados en la BD.

---

## Paso 3 — Copiar imágenes y archivos (`storage/` + `public/`)

Los descargables viven en **`{LARAVEL_ROOT}/storage`** + `path` + `encode_name` (ej. `storage/uploads/files/1/...`).
Las imágenes del blog suelen estar en **`{LARAVEL_ROOT}/public`** + `path` + `encode_name` (ej. `public/images/...`).

```bash
cd scripts
python copy_storage_assets.py
```

Salida: `output/copy_storage_report.json` (conteo de copiados / faltantes).

---

## Paso 4 — Probar conexión y ejecutar `migrate.py`

Antes de correr la migración completa, verifica que puedes conectarte:

```bash
python -c "
import mysql.connector
from dotenv import load_dotenv
import os
load_dotenv()
conn = mysql.connector.connect(
    host=os.getenv('DB_HOST'), port=int(os.getenv('DB_PORT', 3306)),
    database=os.getenv('DB_NAME'), user=os.getenv('DB_USER'), password=os.getenv('DB_PASSWORD')
)
cur = conn.cursor()
cur.execute('SELECT COUNT(*) FROM posts')
print('Posts en DB:', cur.fetchone()[0])
conn.close()
print('Conexión OK')
"
```

Si ves `Posts en DB: XXXX` y `Conexión OK`:

```bash
python migrate.py
```

El script muestra una barra de progreso y genera también `files_manifest.json`, `images_manifest.json` y `slug_audit.json`.

```
Extrayendo autores...
Extrayendo categorías...
Posts a migrar: 2570 (en batches de 100)
Migrando posts: 100%|████████████████| 2570/2570 [03:45<00:00, 11.4 post/s]

============================================================
MIGRACIÓN COMPLETADA
============================================================
  Autores:         3
  Categorías:      13
  Posts OK:        2568 / 2570
  Posts con error: 2
  Imágenes mapeadas: 4231
  Videos mapeados:   189
  Archivos mapeados: 521
  Errores totales:   4
```

---

## Paso 5 — Validación automática (opcional)

```bash
python validate_migration.py
```

Comprueba JSON por línea, duplicados de slug en el export y que no queden `file-download/` sin resolver en el HTML.

---

## Paso 6 — Revisar los archivos generados

Los archivos se crean en `scripts/output/`:

```
output/
├── authors.ndjson
├── categories.ndjson
├── posts.ndjson
├── files_manifest.json
├── images_manifest.json
├── slug_audit.json
├── migration_report.json
├── migration_errors.log
└── copy_storage_report.json   # tras copy_storage_assets.py
```

### Validación manual rápida

```bash
# Ver el primer post migrado
python -c "
import json
with open('output/posts.ndjson') as f:
    post = json.loads(f.readline())
print(json.dumps(post, indent=2, ensure_ascii=False)[:2000])
"
```

### Revisar errores

```bash
# Ver el reporte de errores
python -c "
import json
with open('output/migration_report.json') as f:
    r = json.load(f)
print(f'Errores: {r[\"errors_count\"]}')
for e in r['errors'][:10]:
    print(' -', e)
"
```

### Verificar slugs únicos (crítico para SEO)

```bash
python -c "
import json
slugs = []
with open('output/posts.ndjson') as f:
    for line in f:
        p = json.loads(line)
        slugs.append(p['slug']['current'])
dupes = [s for s in slugs if slugs.count(s) > 1]
if dupes:
    print('DUPLICADOS:', set(dupes))
else:
    print('OK: todos los slugs son únicos')
"
```

---

## Paso 7 — Importar en Sanity

### Instalar Sanity CLI

```bash
npm install -g @sanity/cli
sanity login
```

### Importar en orden (primero dependencias)

```bash
cd scripts/output

# 1. Autores primero (los posts los referencian)
sanity dataset import authors.ndjson production

# 2. Categorías
sanity dataset import categories.ndjson production

# 3. Posts (al final, tienen referencias a autores y categorías)
sanity dataset import posts.ndjson production
```

> **Nota:** Si el dataset `production` no existe aún, créalo primero:
> `sanity dataset create production`

---

## Solución de problemas frecuentes

### Error: `Access denied for user 'root'@'localhost'`
Verifica que el usuario MySQL tiene permisos de lectura (`SELECT`) sobre la base `admin_conta_blog`.

### Error: `Can't connect to MySQL server on '127.0.0.1'`
- Verifica que MySQL está corriendo: `net start mysql` (Windows) o `systemctl start mysql` (Linux)
- Verifica que el puerto en `.env` es correcto (por defecto 3306)

### Posts con `bodyHtml` vacío
Significa que el campo `description` en MySQL era NULL o vacío. Revisa el `migration_report.json` para identificar qué posts afectados.

### Imágenes o descargas con URL rota

1. Ejecuta `python copy_storage_assets.py` y revisa `copy_storage_report.json` (archivos faltantes en disco).
2. Asegura que `MEDIA_BASE_URL` coincide con la URL desde la que Next sirve `public/media/` (p. ej. `https://tudominio.com/media`).
3. En local: `MEDIA_BASE_URL=http://localhost:3000/media` y `npm run dev`.

### Script muy lento
Reduce `BATCH_SIZE` en `.env` para usar menos memoria, o auméntalo (hasta 500) si tienes RAM suficiente.

---

## Después de la importación — checklist

- [ ] Verificar en Sanity Studio que los posts aparecen correctamente
- [ ] Revisar que las imágenes destacadas tienen URL válida
- [ ] Probar 5-10 posts en el nuevo frontend antes de hacer el switch de DNS
- [ ] Confirmar que los slugs coinciden exactamente con los de la URL actual
- [ ] Configurar redirects 301 para URLs que cambiaron (si aplica)
- [ ] Verificar el sitemap generado por Next.js en `/sitemap.xml`
