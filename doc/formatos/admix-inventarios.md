# Formato: `admix-inventarios`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `admix-inventarios` |
| Label UI | Plantilla Excel ADMIX control de inventarios |
| Artículo slug | `plantilla-admix-inventarios-excel-gratis` |
| Landing ventas | `/admix` (FREE descarga · PRO próximamente) |
| Intención SEO | plantilla admix excel, control inventarios excel macros, kardex excel gratis |
| Prioridad tráfico | **Alta** (featured en `/descargas` + `/admix`) |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/tWvBAFmj5soS3piB2TCDQ8BN2izi065g5PawsbqpB2u5YDtbIY7iuhFwFbjR.zip` | Histórico `ADMIX_FREE_V1.0.0.xlsm` + PDFs |
| **2.0.0** | `/downloads/ConTabilizalo_ADMIX_INVENTARIOS_V2.zip` | **ADMIX FREE** (recomendada, pre-deploy) |
| xlsm suelto | `/downloads/ConTabilizalo_ADMIX_INVENTARIOS_V2.xlsm` | Misma build; el catálogo sirve el ZIP |
| Script | `scripts/build-admix-v2.py` | Excel COM + pywin32 |
| Iconos | `scripts/generate-admix-icons.py` | Badge FREE v2.0.0 |
| Tests | `scripts/test_admix_*.py` | COM + matemática pura + QA ActiveX |

## Propósito para el usuario

- Quién lo usa: pymes, contadores y estudiantes que llevan kardex en Excel.
- Qué resuelve: productos, terceros, entradas/salidas/devoluciones, existencias e informes.
- Qué **no** es: ERP, WMS, facturación electrónica DIAN (sin CUFE), ni ADMIX PRO.

## Roadmap de producto (visión)

| Capa | Estado | Notas |
| --- | --- | --- |
| **ADMIX FREE 2.0.0** | **Activo — descarga gratis** | Excel + hojas; promedio ponderado; CTA en `/admix` |
| **ADMIX PRO** | **Próximamente** (landing) | CxC/CxP, más registros, UI nueva, reportes cartera/rotación; WhatsApp queda como canal de interés |
| **ADMIX NET** | Visión | Escritorio modular (inventario, nómina, contabilidad) |

La URL indexada `descarga-gratis-plantilla-excel-avanzada-control-inventario` vuelve a servir el artículo y enlaza a `/admix` y a la guía del hub. Redirect YT/legacy → `/admix`: `/apps/plantilla-excel-inventarios-pro`.

## Normativa / referencias (revisión 2026-12-09)

| Tema | Norma / fuente | Fecha revisión | Notas |
| --- | --- | --- | --- |
| Control de inventarios | Práctica contable / NIIF Pymes | 2026-12-09 | Extracontable / soporte CMV |
| Métodos de costo | Política de la entidad / NIIF Pymes | 2026-12-09 | **Motor = promedio ponderado** |
| Factura electrónica | DIAN / CUFE | 2026-12-09 | Fuera de alcance; disclaimer |

## Estructura del Excel (hojas)

1. **ADMIX** — panel principal (ActiveX)
2. **METODOS_COSTO** — conceptos + límites FREE + respaldo + teaser PRO
3. **PRODUCTS** — maestro de productos
4. **CARDEX** — movimientos / kardex
5. **DOCUMENTOS** — cabeceras
6. **TERCEROS** — clientes / proveedores
7. **config** — tipos documentales
8. **temps** — auxiliares / super-kardex
9. **CONT_INFORME_GENERAL** — informe

## Macros / formularios clave

- UserForms: `FrmCardex`, `FrmProd`, `FrmTerceros`, `FrmDocumentos`, buscadores, reportes, stubs compras/ventas PRO.
- Módulos: `CONSTANTES`, `MEDIADORES` (`esVersionPRO`, `crearCopiaRespaldo`), **`ModCosto`**, `ProdMod`, `ModCardex`, `REPORTES`, etc.
- FREE 2.0.0 publica **VBA bloqueado** (macros usables; código no editable). Clave de build: env `ADMIX_VBA_PASSWORD`. Histórica curso `0330` solo aplica al linaje viejo.

## Métodos de costo (FREE 2.0.0)

| Método | En ADMIX FREE |
| --- | --- |
| Promedio ponderado | **Operativo** |
| PEPS / específico / UEPS | Concepto en METODOS_COSTO; motor sigue en promedio |

## Integridad FREE 2.0.0

- Guarda de stock insuficiente antes de registrar salida / dev. entrada (`FrmCardex` + `ModCosto.PuedeRegistrarSalida`).
- No eliminar producto con filas en kardex (`ClassProducto.eliminar` + UI `FrmProd`).
- Respaldo one-click: `crearCopiaRespaldo`.
- Publish: inject `vbaProject.bin` sobre paquete ActiveX pristine (nunca Save Excel que rompa clics).

## Cómo rebuild / test

```text
python scripts/generate-admix-icons.py
python scripts/build-admix-v2.py
python scripts/test_admix_costing_pure.py
python scripts/test_admix_unit.py
python scripts/test_admix_qa.py
python scripts/test_admix_seed_calc.py
python scripts/test_admix_flows.py
python scripts/update-admix-article.py
```

Requisitos: Excel + pywin32; Trust access to VBA project object model.

## Pendiente (no bloquea FREE 2.0.0)

- [x] Proteger VBA en publish (`scripts/admix_vba_lock.py`) sin romper ActiveX
- [ ] Fase 2 blog: artículos viejos que enlazan el ZIP media
- [ ] PRO Access / NET — roadmap diferido

## Historial breve

| Versión | Fecha | Cambio |
| --- | --- | --- |
| **2.0.0** | 2026-12-09 | FREE: integridad, informe filtros/layout, PRO→WhatsApp, catálogo |
| 2.1.6…2.1.0 | 2026-12-09 | Trabajo técnico previo (relabelado como 2.0.0 de producto) |
| 1.0.0 | legado | `ADMIX_FREE_V1.0.0` curso Contabilizalo |
