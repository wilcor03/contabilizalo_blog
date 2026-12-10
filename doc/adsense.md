# Google AdSense en este proyecto

## Resumen

El sitio usa el script **adsbygoogle** con `NEXT_PUBLIC_ADSENSE_CLIENT` y **slots** definidos en variables `NEXT_PUBLIC_ADSENSE_SLOT_*`. Los valores deben ser **solo números** (6–15 dígitos), tal como aparecen en AdSense → **Anuncios** → **Por unidad de anuncio**.

Si un slot no está definido o no es válido, **no se renderiza** ese bloque (evita errores en consola y espacios vacíos con IDs incorrectos).

El script global se carga una vez en [`app/layout.tsx`](app/layout.tsx) con `next/script` (`afterInteractive`). Con `NEXT_PUBLIC_ADSENSE_CLIENT` definido, el layout también envía `preconnect` / `dns-prefetch` a los dominios de AdSense para acortar la latencia del primer anuncio.

## Anuncios automáticos (Auto Ads)

En la consola de AdSense: **Anuncios** → **Resumen** / **Anuncios automáticos** y activa los formatos que quieras (p. ej. **Anclado** en móvil, **Vignette** entre páginas, **Multiplex** automático). Complementan las unidades manuales del sitio.

## Ubicación en la página

| Variable | Ubicación | Formato recomendado |
|----------|-----------|---------------------|
| `NEXT_PUBLIC_ADSENSE_SLOT_HOME_FEATURED` | Home: entre el artículo destacado y la barra de categorías | Display responsive |
| `NEXT_PUBLIC_ADSENSE_SLOT_HOME_TOP` | Home: tras la barra de categorías, antes del primer grid | Display responsive |
| `NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID` | Home: entre los dos grids de artículos | Display responsive |
| `NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY_TOP` | Página categoría: tras la barra de temas, antes del grid | Display responsive |
| `NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY_END` | Página categoría: al final (tras paginación si aplica) | Multiplex |
| `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_TOP` | Artículo: tras la imagen destacada (si existe), antes del cuerpo | Display responsive |
| `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_IN_CONTENT` | Artículo: **tras el 2.º párrafo** del HTML | In-article (fluid) |
| `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_IN_CONTENT_2` | Artículo: **tras el 6.º párrafo** (solo si hay ≥6 párrafos y existe el slot) | In-article (fluid) |
| `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_BOTTOM` | Artículo: tras el cuerpo (videos/descargas incluidos) | Display responsive |
| `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_END` | Artículo: al final (después de “relacionados” si hay) | Multiplex |
| `NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR` | Artículo: columna derecha fija **lg+**, sticky bajo el header | Display responsive (`auto` + full-width en columna ~300px) |

En la consola de AdSense, crea **unidades distintas** para cada tipo si quieres medir rendimiento por zona.

## Checklist para que los anuncios se vean en producción

1. **Cuenta y sitio en AdSense**: sitio añadido y revisado; el estado del sitio debe permitir mostrar anuncios (no solo “listo para conectar” sin aprobación).
2. **Variables en el hosting** (Vercel, Cloudflare Pages, etc.): `NEXT_PUBLIC_ADSENSE_CLIENT` y cada `NEXT_PUBLIC_ADSENSE_SLOT_*` que uses, con los mismos valores que en `.env.local`.
3. **`ads.txt`**: en [`public/ads.txt`](public/ads.txt) debe figurar tu línea `google.com, pub-XXXX, DIRECT, ...` y ser accesible en `https://tudominio.com/ads.txt` (ya está en el repo para `pub-6749239594655834`; si cambias de editor, actualízalo).
4. **Políticas**: contenido suficiente y original, política de privacidad / cookies si aplica (UE/EEA: consentimiento y posible Consent Mode v2 según normativa y ayuda de Google).

## Rendimiento y SEO (orientación)

- **SEO**: Google no “penaliza” por tener AdSense por sí solo; lo que importa es **no sustituir** el contenido principal con anuncios, **no engañar** al usuario (anuncios como si fueran menús o descargas) y mantener buenos **Core Web Vitals** (LCP del contenido real, CLS bajo, página usable).
- **Este proyecto**: script principal con `afterInteractive` (después de hidratar), una sola carga de `adsbygoogle.js`, reserva de **`min-height: 250px`** en `.ad-slot` / wrappers (también en móvil; CrUX GSC marcaba CLS > 0,1), `contain: layout`, y `preconnect` / `dns-prefetch` a dominios de anuncios cuando hay cliente configurado.
- **Auto Ads** anclados / vignette: si GSC sigue en «necesitan mejora», revisa en AdSense desactivar formatos que insertan UI fuera de los slots reservados.
- **Auto Ads** (vignette, anclado): pueden subir ingresos pero también **INP** o molestia percibida; ajústalos en la consola de AdSense si ves regresión en PageSpeed.
- **Más optimización** (opcional, no implementado por defecto): cargar anuncios solo cuando el bloque entra en vista (**Intersection Observer**) retrasa algo el primer render del anuncio pero puede mejorar LCP/INP; se puede valorar si PageSpeed lo pide.


- **In-article** entre párrafos; no pegado a títulos o listas.
- **Multiplex** al final de lectura o listados largos.
- No imitar **navegación** ni CTAs editoriales con bloques de anuncio (políticas de AdSense).
- Los wrappers usan `aria-label="Publicidad"`.

## Documentación oficial

- [Formatos de anuncio](https://support.google.com/adsense/answer/6002621)
- [Anuncios In-article](https://support.google.com/adsense/answer/9274522)
- [Anuncios Multiplex](https://support.google.com/adsense/answer/9189566)
- [Anuncios display responsivos](https://support.google.com/adsense/answer/9183460)
- [Anuncios automáticos](https://support.google.com/adsense/answer/9262925)

## Código

- Slots: [`lib/adsenseSlots.ts`](lib/adsenseSlots.ts)
- Inserción por párrafos: [`lib/splitHtmlAfterParagraphs.ts`](lib/splitHtmlAfterParagraphs.ts) + [`components/PostBody.tsx`](components/PostBody.tsx)
- Componentes: [`components/AdSense.tsx`](components/AdSense.tsx) (`AdSenseBanner`, `AdSenseInArticle`, `AdSenseMultiplex`, `AdSenseSidebar`)
