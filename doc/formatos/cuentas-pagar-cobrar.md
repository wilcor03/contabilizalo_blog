# Formato: `cuentas-pagar-cobrar`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `cuentas-pagar-cobrar` |
| Label UI | Plantilla control cuentas por pagar y cobrar |
| Artículo slug | `plantilla-cuentas-por-pagar-y-cobrar-excel` |
| Intención SEO | cuentas por cobrar excel, cuentas por pagar excel, cartera por edades |
| Prioridad tráfico | **Alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/Xfn3ub07zouwFM19NjTAqIpmfroWZgxboINWL6chtkmGoXjAzbTd5bjUstZC.xlsx` | Histórico |
| 2.0 | `/downloads/ConTabilizalo_CUENTAS_PAGAR_COBRAR_V2.xlsx` | Panel + CxC + CxP + aging |
| Script | `scripts/build-cuentas-pagar-cobrar-v2.py` | Fuente de verdad v2 |

## Propósito (usabilidad)

- Que una pyme vea en minutos: ¿cuánto me deben? ¿cuánto debo? ¿qué está vencido?
- Gestionar cobro/pago con filtro por estado y nota de seguimiento.
- Reporte de cartera por edades sin macros.
- **No** es contabilidad oficial ni interfaz con DIAN.

## Estructura Excel v2.0

1. **Panel** — KPIs CxC / CxP / neto / vencido  
2. **PorCobrar** — registro clientes (50 filas + filtro)  
3. **PorPagar** — registro proveedores  
4. **Resumen** — tramos Por vencer / Al día / 1-30 / 31-60 / 61-90 / +90  
5. **Empresa** — fecha de corte (driver del aging)  
6. **Instrucciones** — flujo semanal  

## Reglas de cálculo

- Saldo = Valor − Abonos  
- **Aviso** = `vence − corte` (días restantes; negativo = ya venció) — igual que el formato clásico Contabilizalo  
- **Semáforo**: SALDADA · NORMAL (&gt;19) · PENDIENTE (6–19) · VENCIDA (&lt;6)  
- Tramo aging: Por vencer / Al día / 1-30 / 31-60 / 61-90 / Más de 90  
- Aging con `SUMIF` sobre tramo  

## Colores de alerta (formato condicional)

| Condición (columna Aviso) | Color | Etiqueta |
| --- | --- | --- |
| &gt; 19 | Verde `#00B050` | NORMAL |
| 6 a 19 | Amarillo `#FFFF00` | PENDIENTE |
| &lt; 6 (incluye negativos) | Rojo `#FF0000` | VENCIDA |
| Saldo 0 | Gris suave | SALDADA |

También se colorea la celda Semáforo y el saldo cuando es PENDIENTE/VENCIDA.

## Decisiones de diseño

- Una fila = un documento.  
- Columnas editables en gris; calculadas en blanco.  
- Semáforo heredado del xlsx histórico Contabilizalo (`AVISO` + CF).  
- AutoFilter activado.  
- Leyenda en Panel.  
- Ejemplos mixtos (PN, empresa, saldada, vencida).  

## Pendiente v3.0

- [ ] Ranking «cobrar primero» (saldo × días).  
- [ ] Hoja de abonos (varios pagos por factura).  
- [ ] Recordatorio «vence en 7 días».  

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Panel + aging + CxC/CxP usables |
| 1.0 | legado | Histórico Contabilizalo |
