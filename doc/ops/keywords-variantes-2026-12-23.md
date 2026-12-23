# Palabras clave de variante — 23 de diciembre de 2026

Esta lista sale de Google Colombia sin inicio de sesión, con perfil limpio, `hl=es`, `gl=co` y `pws=0`. El autocompletado de Colombia confirma que la frase se escribe. No entrega volumen mensual. Search Console y YouTube entran solo como demanda ya vista en Contabilizalo.

La regla usada es la de la frase concreta. Si esa búsqueda no trae una página pertinente, o trae sitios pertinentes con competencia baja o moderada, la frase puede entrar a la estrategia. Una herramienta parecida en otro sitio no cierra la variante.

Google mostró captcha antes de terminar las 64 frases del lote. Quedaron medidas 16 frases del lote principal y 4 frases prioritarias aparte. El script conserva la caché y puede seguir cuando el captcha caduque.

## Frases para atacar

Estas frases tienen demanda de escritura o de YouTube, y en esta captura los primeros resultados son plantillas sueltas, videos o foros. Gerencie, Actualícese y Excel Total no ocuparon esos primeros puestos.

| Frase | Competencia en esta captura | Qué responde hoy Google | URL de trabajo |
| --- | --- | --- | --- |
| como poner contraseña a un archivo de excel | Baja | Videos de YouTube y guías pequeñas. YouTube del canal ya recibe esta frase. | `/como-poner-contrasena-a-un-archivo-de-excel` |
| como poner contraseña a un archivo de excel para abrirlo | Moderada | YouTube, una pregunta de Microsoft Learn y AulaClic. Separa la clave de apertura de la clave para editar. | La misma URL, con la frase de abrir en el título o en un H2 |
| libro diario en excel para descargar gratis | Baja | Scribd, Pinterest y una plantilla pequeña. | `/formato-libro-diario-y-libro-mayor-excel-gratis` |
| libro diario y libro mayor excel | Baja | Scribd y Pinterest. | La misma URL del formato |
| libro mayor en excel para descargar | Baja | Scribd, WPS y Slidesdocs. | La misma URL del formato |
| formato estado de resultados excel | Baja | Scribd y Pinterest. Ya existe la explicación `/que-es-y-como-elaborar-un-estado-de-resultados-paso-a-paso`; falta el formato descargable alineado a esta frase. | Formato nuevo, enlazado desde esa explicación |
| formato flujo de caja excel | Baja | Scribd, Pinterest y sitios pequeños. | Formato nuevo |
| cuenta de cobro formato excel | Baja | Scribd, Pinterest y Slidesdocs. Varios resultados hablan de cuentas por cobrar, que es otra intención. | Formato de cuenta de cobro para Colombia |
| formato paz y salvo laboral | Baja | Casi todo Scribd. | Formato nuevo, con nota de que no reemplaza la liquidación |
| asiento contable aportes de socios | Baja | Scribd, Studocu y SuperContable. | Artículo con el asiento en Colombia |

El formato de libro diario y libro mayor queda como un solo archivo. El texto debe decir que sirve para práctica y estudio, y que no reemplaza los libros oficiales ni el software contable.

## Frases para mejorar una URL que ya existe

Aquí la búsqueda también está floja, y Contabilizalo ya tiene página. Conviene reescribir esa URL antes de abrir otra.

| Frase | Página propia | Señal propia | Qué falta en la búsqueda |
| --- | --- | --- | --- |
| que es un rango en excel | `/que-son-celdas-filas-columnas-y-rangos-en-excel` | 172 impresiones, posición 49,9 | YouTube, Scribd, Brainly y manuales viejos |
| contabilizar gastos anticipados | `/9-contabilizacion-de-gastos-pagados-por-anticipado` | 63 impresiones, posición 64,1 | Periodificación, Scribd, Studocu y un foro de España |
| sobrante de caja es activo o pasivo | `/33-como-se-contabilizan-los-sobrantes-en-caja` | 54 impresiones, posición 8,2 | Los resultados hablan de sobrantes y no cierran si es activo o pasivo |

La página de sobrantes ya está cerca de la primera página. La respuesta de activo o pasivo cabe al inicio de esa misma URL.

## Frases que esta captura no deja atacar de frente

| Frase | Motivo |
| --- | --- |
| como desbloquear macros en excel | Microsoft Learn aparece varias veces. Competencia alta. |
| como desbloquear macros en excel si el archivo es seguro | Microsoft Tech Community y Microsoft Learn ocupan los primeros puestos. |
| archivo de excel bloqueado para edicion | Microsoft Learn domina la búsqueda. |
| como quitar vista protegida en excel | Microsoft Learn está en el top. Hay que mirar la frase otra vez antes de abrir URL. |
| como desbloquear un archivo de excel descargado | Google respondió sobre todo con quitar la contraseña. La frase escrita no está capturando el bloqueo de un archivo bajado. |
| como desproteger una hoja de excel con contraseña | La frase pide la clave conocida, pero los resultados mezclan videos y páginas para quitar la protección sin la clave. |
| libros de contabilidad obligatorios colombia | Salieron el normograma de la DIAN, ADRES e ICBF, con fragmentos pobres. Hay que abrir esas páginas antes de decidir. |
| como desbloquear un archivo de excel | Frase ambigua. Mezcla archivo descargado, macros y clave olvidada. |
| desbloquear sin la contraseña, olvidé la contraseña, sin saber la clave | La consulta pide abrir un archivo sin la clave. Queda fuera. |

Para el archivo descargado, la siguiente medición debe usar la frase que nombra el bloqueo real, por ejemplo «microsoft ha bloqueado la ejecucion de macros» o «casilla desbloquear excel propiedades». Esas frases salieron en YouTube y en el autocompletado de macros.

## Orden sugerido

1. Reescribir rango en Excel, gastos pagados por anticipado y la respuesta de sobrante de caja. Ya hay impresiones.
2. Publicar la contraseña para abrir un archivo de Excel, enlazada a `/proteger-celdas-hojas-y-libros-de-excel`.
3. Publicar el formato de libro diario y libro mayor, con las tres frases de descarga.
4. Seguir con estado de resultados en Excel, flujo de caja, cuenta de cobro y paz y salvo laboral, un formato por URL.
5. Dejar macros, vista protegida y archivo descargado para una medición con la frase más específica.

## Cómo repetir la medición

```
python scripts/metrics/keyword_variants.py --all --publish-doc
```

El script abre Chrome con un perfil temporal, borra cookies antes de cada consulta y se detiene si aparece captcha. Las semillas, los dominios fuertes y las frases excluidas están en `scripts/metrics/keyword_variants_config.json`.

Para puntuar otra vez lo ya guardado, sin volver a Google:

```
python scripts/metrics/keyword_variants.py --rescore --label 2026-12-23
```
