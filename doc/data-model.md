# Modelo de Datos — MySQL origen vs Sanity destino

El **origen** documentado aquí es la base legada `admin_conta_blog` (Laravel v1). No es la base de datos del blog v2: el **destino operativo** del plan es **Sanity** (esquema de documentos y referencias descrito más abajo). MySQL solo interviene como lectura durante el ETL de migración.

## Base de datos origen: `admin_conta_blog` (MariaDB 10.3)

### Tabla `posts` (~2,570 registros)

```sql
CREATE TABLE `posts` (
  `id`               int(11) NOT NULL,
  `title`            varchar(150) COLLATE utf8_spanish_ci NOT NULL,
  `description`      mediumtext COLLATE utf8_spanish_ci,   -- HTML crudo de Summernote
  `slug`             varchar(200) COLLATE utf8_spanish_ci,
  `created_at`       timestamp NULL,
  `updated_at`       timestamp NULL,
  `status`           varchar(10),                          -- 'publish' | 'draft'
  `meta_keywords`    varchar(300),                         -- keywords separadas por coma
  `meta_description` varchar(350),
  `category_id`      int(11) NOT NULL,                     -- FK → categories.id
  `user_id`          int(11) NOT NULL,                     -- FK → users.id (autor)
  `complements`      longtext CHARACTER SET utf8mb4        -- JSON con menús, prev/next, relacionados
);
```

**Notas importantes:**
- `description` es HTML generado por el editor Summernote. Contiene etiquetas potencialmente sucias (`<span style="...">`).
- `meta_keywords` es un string CSV, no un array. Ejemplo: `"contabilidad,nómina,DIAN"`.
- `complements` es un JSON que almacena navegación lateral, posts relacionados y menús de cursos.
- `status` usa los valores `'publish'` y `'draft'` (similar a WordPress).

### Tabla `categories` (13 registros)

```sql
CREATE TABLE `categories` (
  `id`              int(11) NOT NULL,
  `title`           varchar(100),
  `slug`            varchar(100),
  `description`     text,
  `meta_keywords`   varchar(350),
  `meta_description` varchar(250),
  `created_at`      timestamp NULL,
  `updated_at`      timestamp NULL,
  `related_post_id` int(11)         -- post destacado de la categoría → posts.id
);
```

**Categorías existentes (13):** Contabilidad Básica, Excel, NIIF, Laboral, Tributaria, Nómina, Contabilidad Avanzada, Presupuesto, Auditoría, Finanzas, Costos, Sistemas de Información, Varios.

### Tabla `users` (autores)

```sql
CREATE TABLE `users` (
  `id`    int(11) NOT NULL,
  `name`  varchar(45),
  `email` varchar(45)
  -- password, remember_token: NO se migran (seguridad)
);
```

### Tabla `images` (polimórfica)

```sql
CREATE TABLE `images` (
  `id`             int(11) NOT NULL,
  `alt`            varchar(150),
  `path`           varchar(200),       -- subdirectorio relativo en storage/
  `encode_name`    varchar(150),       -- nombre del archivo codificado
  `original_name`  varchar(100),
  `imageable_id`   int(11),            -- ID del post/entidad propietaria
  `imageable_type` varchar(100)        -- 'App\Models\Blog\Post' para posts
);
```

**URL de imagen en el sitio actual:** `config('custom.images.settings.public_path') + path + encode_name`

### Tabla `videos`

```sql
CREATE TABLE `videos` (
  `id`    int(11) NOT NULL,
  `title` varchar(100),
  `url`   varchar(200)    -- URL de YouTube: https://www.youtube.com/watch?v=XXXX
);
-- Relación: videoables (video_id, videoable_id, videoable_type)
```

### Tabla `files` (descargables)

```sql
CREATE TABLE `files` (
  `id`            int(11) NOT NULL,
  `title`         varchar(150),
  `original_name` varchar(100),
  `encode_name`   varchar(100),
  `path`          varchar(150),
  `downloads`     int(11),
  `type_file_id`  int(11)         -- FK → type_files (Pdf, Excel, PPT, TXT, Word)
);
-- Relación: fileables (file_id, fileable_id, fileable_type)
```

### Tabla `comments` (polimórfica)

```sql
CREATE TABLE `comments` (
  `id`               int(11) NOT NULL,
  `comment`          varchar(300),
  `user_id`          int(11),           -- NULL si es visitante anónimo
  `commentable_id`   int(11) NOT NULL,
  `commentable_type` varchar(45),       -- 'App\Models\Blog\Post'
  `author_name`      varchar(100),      -- para comentaristas anónimos
  `author_email`     varchar(100),
  `author_IP`        varchar(50),
  `approved`         tinyint(1),
  `parent_comment_id` int(11)           -- soporte de comentarios anidados
);
```

---

## Esquema destino: Sanity.io

### Document type: `post`

```typescript
// sanity/schemas/post.ts
{
  name: 'post',
  title: 'Artículo',
  type: 'document',
  fields: [
    { name: 'title',           type: 'string',    title: 'Título' },
    { name: 'slug',            type: 'slug',       title: 'Slug', options: { source: 'title' } },
    { name: 'publishedAt',     type: 'datetime',   title: 'Fecha de publicación' },
    { name: 'updatedAt',       type: 'datetime',   title: 'Última actualización' },
    { name: 'status',          type: 'string',     options: { list: ['publish', 'draft'] } },
    { name: 'category',        type: 'reference',  to: [{ type: 'category' }] },
    { name: 'author',          type: 'reference',  to: [{ type: 'author' }] },
    { name: 'featuredImage',   type: 'image',      fields: [{ name: 'alt', type: 'string' }] },
    { name: 'body',            type: 'array',      of: [{ type: 'block' }, { type: 'image' }] },
    // SEO
    { name: 'seoTitle',        type: 'string' },
    { name: 'seoDescription',  type: 'text',       rows: 3 },
    { name: 'seoKeywords',     type: 'array',      of: [{ type: 'string' }] },
    // Media asociada
    { name: 'videos',          type: 'array',      of: [{ type: 'videoEmbed' }] },
    { name: 'downloadableFiles', type: 'array',    of: [{ type: 'downloadableFile' }] },
    { name: 'relatedPosts',    type: 'array',      of: [{ type: 'reference', to: [{ type: 'post' }] }] },
    // Campo heredado para compatibilidad durante transición
    { name: 'legacyId',        type: 'number',     title: 'ID MySQL original' },
  ]
}
```

### Document type: `category`

```typescript
{
  name: 'category',
  fields: [
    { name: 'title',          type: 'string' },
    { name: 'slug',           type: 'slug' },
    { name: 'description',    type: 'text' },
    { name: 'seoTitle',       type: 'string' },
    { name: 'seoDescription', type: 'text' },
    { name: 'legacyId',       type: 'number' },
  ]
}
```

### Document type: `author`

```typescript
{
  name: 'author',
  fields: [
    { name: 'name',     type: 'string' },
    { name: 'email',    type: 'string' },
    { name: 'legacyId', type: 'number' },
  ]
}
```

### Object types

```typescript
// videoEmbed
{ name: 'videoEmbed', fields: [{ name: 'title', type: 'string' }, { name: 'youtubeUrl', type: 'url' }] }

// downloadableFile
{ name: 'downloadableFile', fields: [
  { name: 'title',    type: 'string' },
  { name: 'fileUrl',  type: 'url' },
  { name: 'fileType', type: 'string', options: { list: ['pdf', 'excel', 'ppt', 'txt', 'word', 'zip'] } },
]}
```

---

## Tabla de mapeo de campos

| Campo MySQL (`posts`) | Campo Sanity (`post`) | Transformación |
|----------------------|-----------------------|----------------|
| `id` | `legacyId` | Directo (para redirects 301) |
| `title` | `title` | Directo |
| `slug` | `slug.current` | Directo |
| `description` | `body` | HTML → PortableText (via `sanity-html-to-portable-text`) o se guarda como HTML en campo `rawHtml` |
| `created_at` | `publishedAt` | Directo (datetime) |
| `updated_at` | `updatedAt` | Directo (datetime) |
| `status` | `status` | Directo |
| `meta_keywords` | `seoKeywords[]` | `"a,b,c".split(',')` → array |
| `meta_description` | `seoDescription` | Directo |
| `category_id` | `category._ref` | Lookup a ID de Sanity del category migrado |
| `user_id` | `author._ref` | Lookup a ID de Sanity del author migrado |
| `complements` | `complements` | JSON raw (campo de compatibilidad) |
| images (via `images` table) | `featuredImage` | Primera imagen → featured, resto en `body` |
| videos (via `videoables`) | `videos[]` | Array de `{ title, youtubeUrl }` |
| files (via `fileables`) | `downloadableFiles[]` | Array de `{ title, fileUrl, fileType }` |

---

## Redirects 301 necesarios (SEO crítico)

El blog actual usa URLs del tipo `/{slug}` (sin prefijo). El nuevo frontend **debe mantener exactamente el mismo patrón de URL** para preservar el ranking de Google.

```
Laravel:  GET /{post}          → Next.js: /[slug]/page.tsx
Laravel:  GET /{category}/c    → Next.js: /categoria/[slug]/page.tsx
```

Si se cambia la estructura de URLs, se deben agregar redirects 301 en `next.config.ts`.
