# Backlog — Herramientas (apps) Contabilizalo

Bitácora para agentes. **No confundir** con `/consultas` (indicadores / pocket) ni con `/descargas` (repositorio de plantillas).

| Sección | Rol | Monetización típica |
| --- | --- | --- |
| **Consultas** | Datos de referencia (TRM, SMMLV, quién declara…) | AdSense + enlaces a Excel |
| **Herramientas** (`/herramientas`) | Apps interactivas + guías SEO largas | AdSense **+** leads, Pro, afiliados, packs |
| **Descargas** | Repositorio de archivos | AdSense en gate/modal + tráfico al hub |

**Principio de producto:** cada herramienta = (1) app usable, (2) landing SEO con intención clara + FAQ AIO, (3) CTA a descarga/curso/Pro cuando aplique. No thin pages solo de keyword.

**IA / AIO:** respuesta concreta arriba; datos verificables con fecha de revisión; JSON-LD `WebApplication` / `FAQPage` / `HowTo` cuando encaje; no inventar norma.

**Móvil (obligatorio en todas):** núcleo puro en `lib/herramientas/` sin React; UI web delgada; misma API para app celular. Ver [`MOBILE.md`](./MOBILE.md).

---

## Orden sugerido de desarrollo

| # | ID | Prioridad | Por qué primero |
| --- | --- | --- | --- |
| ✓ | `digito-verificacion-nit` | Hecho | Ultra simple; SEO «cómo calcular DV NIT/RUT» |
| ✓ | `uvt-convertidor` | Hecho | UVT↔COP + topes |
| ✓ | `calendario-tributario` | Hecho (v1 web) | NIT + perfiles → vencimientos DIAN 2026; waitlist alertas/app |
| ✓ | `retencion-asientos` | Hecho (v1) | Asientos IVA/retefuente/reteIVA + ICA Bogotá opcional; CSV |
| ✓ | `puc-online` | Hecho (fase 1) | Hub `/herramientas/puc` + buscador; URLs por cuenta = fase 2 |
| ✓ | `calculadora-soat-moto` | Hecho | SOAT moto, ciclomotor y motocarro; total con prima, ADRES y RUNT |
| 6 | `rut-guia` | Media-Alta | Volumen orgánico; cuidado: no sustituir MUISCA |
| 7 | `mora-dian` | Media | Complemento UVT/calendario; calculadora con disclaimer |
| 8 | `formularios-empresa` | Media | Alto valor percibido; más complejidad legal/UX |
| 9 | `traspaso-vehiculo-bogota` | Media | Long-tail fuerte; ZIP diligenciado; empezar Bogotá |
| 10 | `revisor-fiscal-topes` | Baja-Media | Pocket corto; puede vivir primero en Consultas |
| 11 | `panel-indicadores` | Baja | Hub que agrupa TRM/UVT/SMMLV cuando haya 3+ tools |

Al terminar cada ítem: anotar fecha, URL canónica, fuentes normativas y enganches AdSense/Pro en la ficha o al pie de este archivo (sección «Hecho»).

---

## 1. Convertidor UVT (+ derivados propuestos)

**Rutas tentativas:** `/herramientas/convertidor-uvt` · aliases SEO en contenido: «UVT a pesos», «cuánto es X UVT 2026».

**App**

- Input: UVT → COP y COP → UVT (UVT vigente curada + año).
- Atajos: 1, 10, 100 UVT; **sanción mínima 10 UVT**; topes frecuentes (1.400 / 4.500 UVT renta, etc.) enlazando a `/quien-declara-renta-colombia`.
- Tabla «equivalencias del día» + fecha de resolución DIAN.

**SEO / AIO**

- H1 alineado a «Convertidor UVT Colombia {año}».
- FAQ: qué es UVT, quién la fija, diferencia año gravable vs año de declaración.
- Reusar `UVT_2026` / proyección de `lib/laborIndicators.ts`.

**Monetización extra (además de AdSense)**

- CTA a Excel retención / certificaciones.
- Lead magnético: «alerta cambio UVT» (email / WhatsApp lista).
- Upsell futuro: pack tributario Pro o ADMIX si hay cruce inventarios/costos.

**Dependencias:** ninguna dura; puede arrancar ya.

---

## 2. Dígito de verificación (NIT / RUT)

**Ruta:** `/herramientas/digito-verificacion-nit` (y «calculadora dígito de verificación»).

**App**

- Algoritmo DIAN/módulo conocidos; input solo dígitos del NIT sin DV; output DV + NIT formateado.
- Explicación paso a paso (buena para AIO y E-E-A-T).
- Enlaces: RUT, cámara de comercio, PUC.

**SEO:** «dígito de verificación NIT», «cómo calcular dígito de verificación».

**Monetización extra**

- Funnel a **formularios empresa** / RUES descargables.
- Banner suave a guías de constitución (sin paywall agresivo).

**Esfuerzo:** muy bajo. Ideal “quick win” de tráfico.

---

## 3. Calendario tributario básico

**Rutas:** `/herramientas/calendario-tributario` + descarga Excel en `/descargas` (entrada catálogo nueva).

**Producto doble**

1. **App web:** mes actual + filtro por último dígito NIT; obligaciones típicas (renta, IVA bimestral/cuatrimestral, retención, ICA si se puede acotar). Empezar **nacional DIAN** antes que distritales.
2. **Excel descargable:** misma lógica, imprimible / editable; nombre `ConTabilizalo_CALENDARIO_TRIBUTARIO_FECHA.xlsx`.

**SEO:** «calendario tributaria DIAN {año}», «vencimientos IVA por dígito».

**AIO:** tabla del mes + “próximo vencimiento” en lead paragraph.

**Monetización extra**

- Excel = imán clásico + gate AdSense.
- Suscripción “recordatorio de vencimientos” (email/WhatsApp) → lead B2B contadores.
- Pack anual Pro (calendario + UVT + mora).

**Riesgo:** fechas DIAN cambian; **fecha de revisión** visible + disclaimer + fuente resolución/decreto.

---

## 4. Contabilización de impuestos (asientos sugeridos)

**ID:** `retencion-asientos`  
**Ruta:** `/herramientas/retencion-fuente-asientos`  
**Núcleo (móvil):** `lib/herramientas/retencion-asientos.ts` → `buildTaxJournal(input)`

**Problema (pilares)**

Sugerir **asientos contables** de una operación con impuestos tipicos en Colombia:

| Impuesto | Alcance fase 1 |
| --- | --- |
| **IVA** | Nacional (19% / 5% / 0%); vista comprador y vendedor |
| **ReteFuente** | Toggle + tarifa/preset orientativo |
| **ReteIVA** | Toggle + % sobre IVA (ej. 15% cuando aplique) |
| **ICA + ReteICA** | **Opcional · Bogotá**: tarifas editables + presets; muestra **ICA neto** (causado − retenido) |

ICA no es nacional: fuera del flujo por defecto; si el usuario elige Bogotá se habilita el bloque ICA/ReteICA.

**No es** un motor completo “régimen × régimen” (eso puede ser fase 2). Fase 1 = montos + asiento PUC pedagógico + CSV.

**Salida**

```ts
{
  ok: true,
  meta: { reviewedAt, disclaimer, location },
  amounts: { base, iva, reteFuente, reteIva, ica, reteIca, icaNeto, payableOrReceivable },
  journal: { party, lines: [{ account, name, debit, credit, memo }] },
  exports: { csv }
}
```

**SEO:** «contabilización IVA», «asiento retención en la fuente», «reteica bogotá», «asiento iva descontable».

**Disclaimer:** pedagógico; tarifas editables; no sustituye DIAN / Acuerdo ICA Bogotá / ERP.

**Monetización:** AdSense; CSV gratis; Excel multi-asiento → Pro; CTA tabla retención / PUC online.

**Fase 2:** matrices por régimen; más ciudades ICA; Excel formateado.

---

## 5. PUC online (definiciones / plan de cuentas)

**Ruta hub:** `/herramientas/puc` (Fase 1 lista).

**Pilares Contabilizalo**

1. Intención de búsqueda: «puc online», «plan único de cuentas colombia», «cuenta 1105», «puc excel».
2. Claridad: buscador + filtros + naturaleza Débito/Crédito; sin muralla.
3. Descarga imán: CTA a `plan-unico-de-cuentas-puc-excel-gratis` (v2 arriba).
4. AdSense: landing con H2/FAQ + slots; app arriba del fold.
5. E-E-A-T: Dec. 2650/1993 pedagógico; disclaimer NIIF (Ley 1314 / CTCP).
6. Enlazado: hub ↔ Excel ↔ kardex/inventario / ADMIX cuando aplique.
7. Homologación móvil: `searchPuc` / `getPucAccount` en `lib/herramientas/puc.ts`.

### Fases

| Fase | Qué | Estado |
| --- | --- | --- |
| **1** | Hub único + catálogo JSON desde Excel v2 + buscador/filtros + gloss top cuentas + SEO/FAQ/AdSense + CTA Excel | **Hecha** |
| **2** | URLs selectivas (`/herramientas/puc/1105`…) solo cuentas/grupos con query GSC / top PyME; no 2.400 landings | Pendiente |
| **3** | Favoritos, export CSV, deep-link app; aliases NIIF presentación (sin romper códigos) | Pendiente |

**Norma (texto canónico en UI):** catálogo tipo PUC comerciantes (Dec. 2650/1993). Bajo NIIF no hay un único plan obligatorio genérico; adapta a tu política contable / supervisor.

**Datos:** regenerar con `python scripts/export-puc-online-data.py` (lee `ConTabilizalo_PUC_V2.xlsx`).

**Monetización:** Excel PUC; ADMIX/kardex en inventario; futuro Pro (favoritos / PDF).

---

## 6. RUT (definiciones + guías posicionables)

**No** simular el formulario oficial MUISCA como “RUT válido DIAN”.

**Producto**

- Hub `/herramientas/rut` o reforzar/expandir posts existentes (`que-es-el-rut`, inscripción) + landing herramienta.
- Secciones: qué es, quién debe inscribirse, casillas frecuentes, errores comunes, DV, responsabilidades.
- Opcional: **borrador pedagógico** de datos (checklist) que el usuario copia a MUISCA — disclaimer fuerte.

**SEO:** «qué es el RUT», «cómo diligenciar RUT», «casillas RUT».

**Monetización extra**

- Enlace a DV + constitución empresa + RUES.
- Lead: “checklist constitución” PDF/email.

---

## 7. Interés de mora DIAN (del lote “propuesto”)

**Ruta:** `/herramientas/interes-mora-dian`.

- Usura (consumo/ordinario) − 2 puntos (art. 635 ET); liquidación orientativa capital × días.
- Tasa del mes **curada** o enlazada a fuente Superfinanciera; no scrapear frágil sin plan B.
- Disclaimer: no liquidación oficial.

**Monetización:** AdSense + CTA calendario/UVT + lead contadores.

---

## 8. Llenado de formularios — creación de empresa

**Ruta:** `/herramientas/formularios-crear-empresa` (fase Bogotá / una cámara piloto).

**Flujo**

1. Wizard: datos mínimos (razón social, NIT/prep, domicilio, actividades CIIU, representantes…).
2. Genera paquetes diligenciados (RUES / anexos según disponibilidad de plantillas fillable propias o PDF Contabilizalo).
3. Entrega **ZIP** vía `/api/...` con nombre `ConTabilizalo_…`.

**SEO:** «formularios crear empresa Colombia», «RUES diligenciado», long-tails por ciudad.

**Legal / producto**

- No sustituye asesoría ni radicación en cámara.
- Textos oficiales cambian: versionar plantillas; ciudad explícita en UI.

**Monetización extra (clave)**

- **Freemium:** 1 set gratis con AdSense / watermark; pack multi-ciudad o “sin marca” de pago.
- **Pago por ZIP** (one-shot) o suscripción contadores (N clientes/mes).
- Afiliados: firma electrónica, contador partner, cámara (si hay programa).
- Upsell WhatsApp “revisión humana” (servicio local).

---

## 9. Traspaso de vehículo (iniciar Bogotá)

**Ruta:** `/herramientas/traspaso-vehiculo-bogota`.

**Entregables en ZIP (meta inicial)**

- Compraventa / contrato
- Formulario de traspaso (plantilla pedagógica o oficial fillable si hay licencia de uso)
- Mandato / poder si aplica al flujo elegido

**SEO:** «traspaso vehículo Bogotá formularios», «contrato compraventa carro diligenciado».

**Monetización:** mismo modelo freemium/ZIP de pago que empresa; AdSense en wizard; upsell “otros municipios”.

**Riesgo alto:** requisitos SDM / RUNT cambian; checklist + disclaimer + “verifica en ventanilla/virtual”.

---

## IA (Gemini, etc.) — requisitos transversales

Para **cada** herramienta al publicar:

1. Primer pantalla: respuesta/acción útil sin scroll infinito.
2. Datos con **fecha de revisión** y enlace a fuente.
3. FAQ con preguntas naturales (“¿cuánto es 1 UVT 2026?”).
4. Schema útil (`WebApplication`, `FAQPage`, `BreadcrumbList`).
5. Enlazado interno: Herramienta ↔ Consultas ↔ Descargas ↔ artículos legacy.
6. Evitar promesas (“reemplaza DIAN / cámara / RUNT”).

---

## Monetización más allá de AdSense (marco)

| Modelo | Dónde aplica mejor | Notas |
| --- | --- | --- |
| AdSense (in-tool + gate descarga) | Todas | No tapar CTA principal del wizard |
| Lead email/WhatsApp | Calendario, UVT, formularios | Lista “alertas normativas” |
| Freemium / pago por ZIP | Empresa, traspaso | Alto ARPU percibido |
| Suscripción contador | Calendario + formularios multi-cliente | B2B |
| ADMIX / Excel hub | PUC, UVT, nómina relacionada | Ya hay assets |
| Afiliados / partners | Constitución, traspaso | Solo si transparentes |
| Contabilizalo Pro (futuro) | Bundle herramientas | Misma marca que waitlist ADMIX Pro |

**Regla:** la app gratis debe ser completa para la intención principal; el pago quita fricción (ciudades, marca, lote, soporte), no bloquea el “hola mundo” SEO.

---

## Nav / IA del sitio

- Menú **Herramientas** distinto de **Consultas** (desktop + móvil).
- Índice `/herramientas` con cards; consultas existentes **no se mueven** de URL.

### Pilares al construir (2026-12-09)

1. **Posicionable:** H1/meta/FAQ + JSON-LD `WebApplication`/`FAQPage`; respuesta útil arriba.
2. **Fácil:** calculadora usable en el primer viewport; sin registro.
3. **AdSense primero:** slots `articleTop` / `inContent` / `articleBottom` **debajo** de la app (nunca tapando el input). Contenido suficiente para Auto Ads. Después escalamos leads/Pro/ZIP.

---

## Hecho

| Fecha | ID | URL | Notas |
| --- | --- | --- | --- |
| 2026-12-09 | hub | `/herramientas` | Catálogo + nav + sitemap |
| 2026-12-09 | `digito-verificacion-nit` | `/herramientas/digito-verificacion-nit` | SEO «cómo calcular DV NIT/RUT»; UI destacada; núcleo `lib/herramientas/nit-dv.ts` (`calculateNitDv`) |
| 2026-12-09 | `uvt-convertidor` | `/herramientas/convertidor-uvt` | Núcleo `lib/herramientas/uvt.ts` + `uvt-config.web.ts` |
| 2026-12-09 | arch móvil | `doc/herramientas/MOBILE.md` | Capas núcleo/UI; todas las tools deben homologar a app |
| 2026-12-09 | backlog | `retencion-asientos` | Retención + asientos entre regímenes; export Excel/plano/API |
| 2026-12-09 | `calendario-tributario` | `/herramientas/calendario-tributario` | V1: NIT+perfiles, datos PDF DIAN 2026; waitlist alertas (`/api/calendario-alertas-waitlist`). Pendiente: Excel + app membresía |
| 2026-12-10 | `puc-online` | `/herramientas/puc` | Fase 1: buscador + catálogo Dec. 2650 pedagógico + CTA Excel |
| 2026-12-10 | `retencion-asientos` | `/herramientas/retencion-fuente-asientos` | V1: asientos IVA/retefuente/reteIVA; ICA+reteICA Bogotá opcional; ICA neto; CSV. Fase 2: matrices régimen |
| 2026-12-23 | `calculadora-soat-moto` | `/herramientas/calculadora-soat-moto` | Tabla 1: moto, ciclomotor, motocarro, tricimoto y cuadriciclo. 2026 vigente (Circular 022 de 2025 + RUNT $2.400). 2027 en proyecto (Circular Externa 22 de 2026). Sin PDF. Núcleo `calculateSoatMoto`. |

**Siguiente:** `rut-guia` · o Excel calendario / refinamiento asientos (Excel formateado Pro).
