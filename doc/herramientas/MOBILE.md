# Homologación web → app móvil (Herramientas)

Todas las herramientas deben poder vivir en **web (AdSense/SEO)** y luego en **app celular** sin reescribir la regla de negocio.

## Capas

| Capa | Web | Móvil |
| --- | --- | --- |
| **Núcleo puro** | `lib/herramientas/*.ts` | Mismo código (paquete npm interno / copia sync / monorepo) |
| **Config / cifras** | `*-config.web.ts` o CMS | JSON embebido o remote config (misma forma) |
| **UI** | `components/*` + `app/herramientas/*` | Pantallas RN / Flutter |
| **SEO / AdSense** | Solo web | No aplica; app = IAP / freemium / leads |

## Contrato

1. **Sin React, sin `window`, sin `fetch` en el núcleo** (salvo módulos explícitos `*.web.ts` / `*.native.ts`).
2. Cada tool expone una función principal tipo `calculateX(input) → { ok, ... } | { ok: false, error, message }`.
3. DTOs tipados exportados (`NitDvResult`, `UvtConvertResult`, futuros asientos).
4. Exportaciones futuras (Excel / plano / API contable) = funciones puras que reciben el DTO y devuelven `string` | `Uint8Array` | filas CSV — la app solo guarda el archivo.

## Ya homologables

| Tool | API núcleo |
| --- | --- |
| DV NIT/RUT | `calculateNitDv(raw)` |
| UVT | `convertUvt({ config, yearKey, mode, amountRaw })` + `WEB_UVT_CONFIG` |
| Calendario DIAN | `queryCalendar({ nitRaw, profiles })` |
| PUC online | `searchPuc({ query, classId, pymeOnly, level, limit })` · `getPucAccount(code)` · `getPucChildren(code)` |
| Asientos impuestos | `buildTaxJournal(input)` → montos + líneas + CSV |
| SOAT moto | `calculateSoatMoto({ kind, cilindrajeRaw, year })` |

## Al crear una herramienta nueva

1. Crear `lib/herramientas/<id>.ts` puro + tests mentales / script.
2. UI web delgada que solo llama al núcleo.
3. Landing SEO + AdSense.
4. Anotar en `BACKLOG.md` el ID y la API pública.
5. No meter lógica tributaria dentro del JSX.
