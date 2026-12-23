# Siguiente oleada (Etapa 2) — pendiente de datos

La **oleada 1** usó el informe de **funciones de IA generativa** (dic 2026). Baseline: [`baseline-oleada1.md`](./baseline-oleada1.md).

## Preferido — API

Con setup de [`gsc-ga4-api.md`](./gsc-ga4-api.md):

```powershell
python scripts/metrics/run_all.py --days 90 --label etapa2-input
```

Luego en el chat: *«Analiza tmp/metrics/etapa2-input/report.md y arma oleada 2»*.

## Fallback — CSV manual

1. GSC → **Rendimiento** → búsqueda **Web** (no solo IA).
2. Rango: **Últimos 3 meses** (o 6).
3. Export **Consultas** → `tmp/gsc/consultas-search-web.csv`.
4. Export **Páginas** → `tmp/gsc/paginas-search-web.csv`.
5. Chat: *«Analiza tmp/gsc y arma oleada 2»*.

Así se priorizan 5–10 URLs reales sin doorways.
