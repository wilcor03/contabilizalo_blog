# Guía paso a paso: AdSense y despliegue (Vercel)

Esta guía explica **qué es cada cosa** y **qué debes hacer tú**, en orden.

---

## Parte 1 — Qué es AdSense (en pocas palabras)

**Google AdSense** es el servicio de Google que pone anuncios en tu web y te paga cuando los usuarios los ven o hacen clic (según las reglas de Google).

Tu proyecto **no guarda** el dinero ni “activa” los anuncios solo: tú debes:

1. Tener una **cuenta de AdSense** aceptada.
2. Dar de alta tu **sitio web** (la URL pública, por ejemplo `https://contabilizalo.com`).
3. Crear en AdSense **unidades de anuncio** (cada una tiene un **número de slot**).
4. Copiar esos datos a **variables de entorno** (archivo local y/o Vercel) para que el código muestre los anuncios.

**`ca-pub-…`** = ID de tu cuenta de editor (cliente). Va en `NEXT_PUBLIC_ADSENSE_CLIENT`.

**`data-ad-slot="1234567890"`** = ID numérico de **una** unidad concreta (banner del home, in-article, etc.). Cada zona del sitio puede usar un slot distinto si creas varias unidades en AdSense.

---

## Parte 2 — Qué hace ya el código de este proyecto

- Carga **una sola vez** el script de Google (`adsbygoogle.js`).
- En cada página, si la variable del slot está bien puesta, pinta el bloque de anuncio correspondiente.
- Si una variable está **vacía o mal**, ese bloque **no se muestra** (así evitas errores raros en consola).

La correspondencia **variable → lugar en la web** está en [adsense.md](adsense.md) (tabla). No hace falta repetirla aquí; lo importante es saber que **cada fila de la tabla es una variable distinta** que puedes rellenar o dejar vacía.

---

## Parte 3 — Qué debes hacer en Google AdSense (consola web)

Hazlo en el orden que puedas; algunos pasos dependen de que Google haya aprobado tu sitio.

### 3.1 Entrar a AdSense

1. Ve a [https://www.google.com/adsense/](https://www.google.com/adsense/) e inicia sesión con la cuenta de Google que usas para el blog.

### 3.2 Conectar tu sitio (si aún no lo hiciste)

1. En AdSense, busca la opción para **añadir un sitio** o **sitios**.
2. Pon la URL **exacta** donde vivirá el blog en producción, por ejemplo `https://contabilizalo.com` (con `https://`, sin barra al final).
3. Sigue las instrucciones de Google (a veces piden pegar un código en la web o verificar el dominio). Tu proyecto ya puede servir `ads.txt` desde `public/ads.txt`; en producción debe abrirse `https://tu-dominio.com/ads.txt`.

### 3.3 Esperar revisión (si aplica)

- Hasta que el sitio esté **aprobado** o en el estado correcto, a veces solo verás espacios vacíos o anuncios de prueba. Eso es normal al principio.

### 3.4 Crear unidades de anuncio y copiar los números

Para **cada zona** donde quieras dinero (home, artículo, sidebar, etc.):

1. En AdSense entra a **Anuncios** → algo como **Por unidad de anuncio** o **Unidades de anuncio** (el menú puede variar ligeramente).
2. Pulsa **Nueva unidad de anuncio** (o equivalente).
3. Elige el **tipo** que coincida con lo que configuraste en el blog:
   - **Display** (responsive) → para banners en home, categoría, arriba/abajo del artículo, sidebar.
   - **In-article** → para el anuncio **dentro** del texto del artículo.
   - **Multiplex** (a veces aparece como formato relacionado / autorelaxed) → para el bloque al final del artículo o al final de categoría.
4. Dale un **nombre** que entiendas tú (ej. `blog_sidebar`, `blog_in_article`).
5. Al guardar, AdSense te muestra un **código**. De ahí solo necesitas:
   - **`data-ad-client="ca-pub-XXXXXXXX"`** → es el mismo para todas las unidades de tu cuenta.
   - **`data-ad-slot="NNNNNNNNNN"`** → **este número es distinto por cada unidad** que crees.

Repite el paso 3.4 **por cada variable** que quieras usar en `.env` (puedes crear una unidad por variable o reutilizar el mismo slot en varias zonas si AdSense te lo permite; para medir mejor, suele ser mejor una unidad por zona).

---

## Parte 4 — Qué debes hacer en tu ordenador (`.env.local`)

1. En la raíz del proyecto, copia el archivo de ejemplo:
   - De: `.env.local.example`
   - A: `.env.local` (si no existe ya).
2. Abre **`.env.local`** con el editor de texto.
3. Rellena al menos:
   - **`NEXT_PUBLIC_ADSENSE_CLIENT=`** → pega tu `ca-pub-…` completo (el de `data-ad-client`).
   - **`NEXT_PUBLIC_ADSENSE_SLOT_...=`** → pega **solo el número** del slot de la unidad que corresponda a esa línea (sin comillas, sin espacios).
4. Las líneas que **no uses** déjalas vacías o coméntalas; el sitio simplemente no mostrará ese bloque.
5. **No subas** `.env.local` a Git (debe estar en `.gitignore`); es secreto de tu máquina.

Para probar en local: `npm run build` y `npm run start`, y abre el blog en el navegador.

---

## Parte 5 — Qué debes hacer en Vercel (producción)

Vercel **no lee** tu `.env.local`. Debes **copiar las mismas variables** al panel de Vercel.

1. Entra a [vercel.com](https://vercel.com) → tu **proyecto** del blog.
2. **Settings** → **Environment Variables**.
3. Añade **una fila por variable** (mismo nombre y mismo valor que en `.env.local`), por ejemplo:
   - `NEXT_PUBLIC_ADSENSE_CLIENT`
   - `NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR`
   - `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_IN_CONTENT`
   - … y todas las que uses.
4. Marca el entorno **Production** (y **Preview** si quieres anuncios también en previews).
5. Guarda y ve a **Deployments** → en el último deploy, menú **⋯** → **Redeploy** (para que el nuevo build coja las variables).

También conviene tener en Vercel:

- `NEXT_PUBLIC_SITE_URL` = URL pública real (ej. `https://contabilizalo.com`).
- Las variables de **Sanity** y `NEXT_PUBLIC_MEDIA_BASE_URL` como en el ejemplo.

---

## Parte 6 — Cómo comprobar que va bien

1. Abre tu web en producción.
2. Abre `https://tu-dominio.com/ads.txt` — debe verse una línea con `google.com, pub-…`.
3. Mira si aparecen bloques de anuncios (puede tardar o verse en blanco hasta que AdSense sirva inventario).
4. Si algo falla: en el navegador **F12** → pestaña **Consola** y busca errores que mencionen `adsbygoogle` o el slot.

---

## Resumen en una frase

**AdSense:** crear cuenta/sitio/unidades en la web de Google y copiar `ca-pub-…` y cada `slot` numérico.  
**Tu trabajo en el proyecto:** pegarlos en `.env.local` (local) y en **Vercel → Environment Variables** (producción), luego redeploy.

Si quieres, en un siguiente mensaje dime **solo** qué dominio usas en producción (sin pegar secretos) y te digo el valor exacto recomendado para `NEXT_PUBLIC_SITE_URL`.
