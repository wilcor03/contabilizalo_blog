# -*- coding: utf-8 -*-
"""
Hub Descargas: categoría, artículos SEO, plantillas v2.0 y catálogo actualizado.
Ejecutar: python scripts/build-downloads-hub.py
"""
from __future__ import annotations

import json
import re
import shutil
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side

ROOT = Path(__file__).resolve().parents[1]
POSTS_PATH = ROOT / "public" / "data" / "posts.json"
CATS_PATH = ROOT / "public" / "data" / "categories.json"
DOWNLOADS_DIR = ROOT / "public" / "downloads"
CATALOG_TS = ROOT / "lib" / "downloadsCatalog.ts"
MEDIA_ROOT = ROOT / "public"

CAT_SLUG = "descargas"
NAVY, SKY, MUTED, LINE, WHITE, SOFT, AMBER, AMBER_TXT = (
    "0F2744",
    "0369A1",
    "64748B",
    "CBD5E1",
    "FFFFFF",
    "F8FAFC",
    "FEF3C7",
    "92400E",
)
thin = Border(
    left=Side(style="thin", color=LINE),
    right=Side(style="thin", color=LINE),
    top=Side(style="thin", color=LINE),
    bottom=Side(style="thin", color=LINE),
)


def fill(c: str) -> PatternFill:
    return PatternFill("solid", fgColor=c)


def font(size=11, bold=False, color="334155", italic=False) -> Font:
    return Font(name="Calibri", size=size, bold=bold, color=color, italic=italic)


# id -> metadata for hub generation
# kind: form | list | macro | package
# skip_v2_xlsx: use existing factura v2 path
SPECS: list[dict] = [
    {
        "id": "admix-inventarios",
        "slug": "plantilla-admix-inventarios-excel-gratis",
        "label": "Plantilla Excel ADMIX control de inventarios",
        "linkTitle": "Descarga gratis plantilla Excel ADMIX control de inventarios",
        "search": "admix inventarios kardex stock",
        "fileUrl": "/media/uploads/files/1/tWvBAFmj5soS3piB2TCDQ8BN2izi065g5PawsbqpB2u5YDtbIY7iuhFwFbjR.zip",
        "fileType": "zip",
        "kind": "package",
        "v2_name": None,  # sin xlsx aparte; v2 = mismo paquete etiquetado vigente
        "h1": "Plantilla ADMIX control de inventarios en Excel (gratis)",
        "seoTitle": "Plantilla ADMIX inventarios Excel gratis | Contabilizalo",
        "seoDesc": "Descarga la plantilla ADMIX para control de inventarios en Excel: kardex, stock y videos guía. Recurso gratis en Contabilizalo.com.",
        "keywords": ["plantilla admix inventarios", "control inventarios excel", "kardex excel gratis"],
        "legal": "Herramienta de gestión de inventarios. No es software de facturación electrónica.",
        "how": [
            "Descarga el ZIP desde Descargas o desde este artículo.",
            "Extrae la carpeta y abre el libro principal en Excel.",
            "Sigue los videos guía de la categoría Inventarios en Excel.",
        ],
        "columns": [],
    },
    {
        "id": "factura-venta",
        "slug": "formato-factura-de-venta-excel-gratis-colombia-v2",
        "label": "Formato Excel factura de venta",
        "linkTitle": "Descarga gratis formato factura de venta en Excel Colombia",
        "search": "factura venta plantilla formato excel gratis dian requisitos art 617 colombia",
        "fileUrl": "/media/uploads/files/1/LkXLOCF7eqJlBg2yFEgU6bOhzq30xNAtDFw8cmXgPOKjQ83YfLBPjyKpX4mq.xltx",
        "fileType": "excel",
        "kind": "form",
        "v2_name": "ConTabilizalo_FACTURA_VENTA_V2.xlsx",
        "reuse_v2": True,
        "h1": "Formato factura de venta en Excel gratis (Colombia) v2.0",
        "seoTitle": "Formato factura de venta Excel gratis Colombia v2.0",
        "seoDesc": "Descarga y aprende a usar el formato de factura de venta en Excel v2.0 para Colombia: art. 617 ET, IVA, numeración DIAN e instrucciones claras.",
        "keywords": [
            "formato factura de venta excel",
            "plantilla factura de venta excel gratis",
            "formato factura de venta colombia",
        ],
        "legal": "Art. 617 ET y Res. DIAN 227/2025. No genera CUFE ni reemplaza factura electrónica.",
        "how": [
            "Completa emisor, resolución DIAN y cliente.",
            "Llena ítems; IVA y totales se calculan solos.",
            "Usa solo como borrador pedagógico si estás obligado a facturar electrónicamente.",
        ],
        "columns": ["#", "Código", "Descripción", "Cant.", "Und.", "Vr unitario", "% IVA", "IVA", "Valor"],
    },
    {
        "id": "nomina",
        "slug": "formato-nomina-excel-gratis-colombia",
        "label": "Formato nómina en Excel",
        "linkTitle": "Descarga gratis formato nómina en Excel",
        "search": "nomina contratos trabajo liquidacion",
        "fileUrl": "/media/uploads/files/1/qsrIbk6VWdqZ4ZAcm34XBVxSh4LuF9r1L7CmhU1X9DncQCKh7CTPb50739SB.xlsx",
        "fileType": "excel",
        "kind": "list",
        "v2_name": "ConTabilizalo_NOMINA_V2.xlsx",
        "h1": "Formato de nómina en Excel gratis (Colombia)",
        "seoTitle": "Formato nómina Excel gratis Colombia | Descargar plantilla",
        "seoDesc": "Descarga el formato de nómina en Excel v2.0: empleados, sueldo, devengos, deducciones y neto a pagar. Plantilla clara para Colombia.",
        "keywords": ["formato nomina excel", "plantilla nomina excel gratis", "nomina colombia excel"],
        "legal": "Referencia CST y prácticas de liquidación. Verifica aportes y retenciones vigentes con tu contador o software de nómina.",
        "how": [
            "Registra cada empleado en una fila del periodo.",
            "Completa sueldo básico, horas extras, comisiones y deducciones.",
            "Revisa el neto a pagar antes de exportar o imprimir.",
        ],
        "columns": [
            "#",
            "Empleado",
            "Documento",
            "Cargo",
            "Días",
            "Sueldo básico",
            "Devengos",
            "Deducciones",
            "Neto",
        ],
    },
    {
        "id": "recibo-caja-ingreso",
        "slug": "formato-recibo-de-caja-excel-gratis",
        "label": "Formato recibo de caja / comprobante de ingreso",
        "linkTitle": "Descarga gratis formato recibo de caja en Excel",
        "search": "recibo caja ingreso comprobante",
        "fileUrl": "/media/uploads/files/1/BTpIAjBUZM145GL8mc1BcJDYhQB6AKKYugmeD98J9qNlJ04kC2uG04roA0md.xlsx",
        "fileType": "excel",
        "kind": "form",
        "v2_name": "ConTabilizalo_RECIBO_CAJA_INGRESO_V2.xlsx",
        "h1": "Formato recibo de caja o comprobante de ingreso en Excel",
        "seoTitle": "Formato recibo de caja Excel gratis | Comprobante de ingreso",
        "seoDesc": "Descarga el formato de recibo de caja / comprobante de ingreso en Excel v2.0. Ideal para registrar entradas de dinero en tu negocio.",
        "keywords": ["formato recibo de caja excel", "comprobante de ingreso excel", "recibo caja gratis"],
        "legal": "Soporte interno de caja. No sustituye factura electrónica cuando la operación lo exige.",
        "how": [
            "Indica número de recibo, fecha y quien entrega el dinero.",
            "Describe el concepto y el valor recibido.",
            "Firma de cajero y de quien paga.",
        ],
        "columns": ["Concepto", "Referencia", "Forma de pago", "Valor"],
    },
    {
        "id": "comprobante-egreso",
        "slug": "formato-comprobante-de-egreso-excel-gratis",
        "label": "Formato comprobante de egreso en Excel",
        "linkTitle": "Descarga gratis formato egreso o comprobante de pago Excel",
        "search": "egreso pago comprobante formato",
        "fileUrl": "/media/uploads/files/1/snQ40TAa2WMQikBdggLCaRFtKhF3WP14t3u6smpoQNDVREfYDBMsHZVOEbq4.xlsx",
        "fileType": "excel",
        "kind": "form",
        "v2_name": "ConTabilizalo_COMPROBANTE_EGRESO_V2.xlsx",
        "h1": "Formato comprobante de egreso o pago en Excel",
        "seoTitle": "Formato comprobante de egreso Excel gratis",
        "seoDesc": "Descarga el formato de comprobante de egreso en Excel v2.0 para documentar pagos y salidas de caja de forma clara.",
        "keywords": ["formato comprobante de egreso", "comprobante de pago excel", "egreso caja excel"],
        "legal": "Documento soporte interno de egresos. Conserva evidencias bancarias o facturas del proveedor.",
        "how": [
            "Número, fecha, beneficiario y NIT/C.C.",
            "Concepto del pago y valor.",
            "Medio de pago y firmas de autorización.",
        ],
        "columns": ["Concepto", "Documento soporte", "Medio de pago", "Valor"],
    },
    {
        "id": "cotizacion",
        "slug": "formato-cotizacion-excel-gratis",
        "label": "Formato de cotización en Excel",
        "linkTitle": "Descarga gratis formato cotización en Excel",
        "search": "cotizacion presupuesto oferta",
        "fileUrl": "/media/uploads/files/1/QHDlOX6KxFeKcClEyf8YwBzFQ0NeufONPxh2Yva14Hy9G6pXtXZB5M10REi6.xlsx",
        "fileType": "excel",
        "kind": "form",
        "v2_name": "ConTabilizalo_COTIZACION_V2.xlsx",
        "h1": "Formato de cotización en Excel gratis",
        "seoTitle": "Formato cotización Excel gratis | Plantilla oferta comercial",
        "seoDesc": "Descarga la plantilla de cotización en Excel v2.0: datos del cliente, ítems, IVA y validez de la oferta.",
        "keywords": ["formato cotizacion excel", "plantilla cotizacion gratis", "presupuesto excel"],
        "legal": "Documento comercial. Al aceptar, emite el soporte fiscal que corresponda (factura electrónica u otro).",
        "how": [
            "Datos de tu empresa y del cliente.",
            "Ítems con cantidad, precio e IVA.",
            "Indica vigencia de la oferta y condiciones de pago.",
        ],
        "columns": ["#", "Descripción", "Cant.", "Vr unitario", "% IVA", "Valor"],
    },
    {
        "id": "conciliacion-01",
        "slug": "formato-conciliacion-bancaria-excel-gratis",
        "label": "Formato conciliación bancaria en Excel",
        "linkTitle": "Descarga gratis formato conciliación bancaria Excel",
        "search": "conciliacion banco extracto",
        "fileUrl": "/media/uploads/files/1/REd5gcw8kmAKbjV3SQsY3Lee46O8AEBBeDg9tE5TInIEPGwuE9394DRIsfTe.xlsx",
        "fileType": "excel",
        "kind": "list",
        "v2_name": "ConTabilizalo_CONCILIACION_BANCARIA_V2.xlsx",
        "h1": "Formato de conciliación bancaria en Excel",
        "seoTitle": "Formato conciliación bancaria Excel gratis",
        "seoDesc": "Descarga el formato de conciliación bancaria en Excel v2.0: saldo libros vs extracto, cheques pendientes y consignaciones.",
        "keywords": ["formato conciliacion bancaria excel", "plantilla conciliacion bancaria"],
        "legal": "Control interno contable. Cruza siempre con el extracto oficial del banco.",
        "how": [
            "Anota saldo en libros y saldo en extracto.",
            "Lista cheques pendientes, consignaciones y notas débito/crédito.",
            "Cuadra la diferencia hasta llegar a cero.",
        ],
        "columns": ["Fecha", "Descripción", "Ref.", "Débito", "Crédito", "Saldo"],
    },
    {
        "id": "conciliacion-ejemplo",
        "slug": "plantilla-conciliacion-bancaria-ejemplo-excel",
        "label": "Formato conciliación bancaria (ejemplo)",
        "linkTitle": "Descarga gratis plantilla conciliación bancaria en Excel",
        "search": "conciliacion bancaria formato",
        "fileUrl": "/media/uploads/files/1/sT2UI9Ae2adbYjZuNwQWVE2uNfNya9LiJfUVe7pAmmL3rmZOBm9oFSrHbtn6.xlsx",
        "fileType": "excel",
        "kind": "list",
        "v2_name": "ConTabilizalo_CONCILIACION_EJEMPLO_V2.xlsx",
        "h1": "Plantilla de conciliación bancaria con ejemplo en Excel",
        "seoTitle": "Plantilla conciliación bancaria ejemplo Excel gratis",
        "seoDesc": "Plantilla Excel v2.0 de conciliación bancaria con estructura de ejemplo para aprender a cuadrar el banco.",
        "keywords": ["conciliacion bancaria ejemplo excel", "plantilla conciliacion"],
        "legal": "Material de práctica. Adapta cuentas y fechas a tu extracto real.",
        "how": [
            "Revisa el ejemplo diligenciado en la hoja de trabajo.",
            "Sustituye datos por los de tu periodo.",
            "Verifica que el saldo conciliado coincida.",
        ],
        "columns": ["Fecha", "Detalle", "Libros", "Banco", "Diferencia"],
    },
    {
        "id": "conciliacion-diligenciado",
        "slug": "formato-conciliacion-bancaria-diligenciado-excel",
        "label": "Formato conciliación bancaria diligenciado",
        "linkTitle": "Descarga gratis formato conciliación bancaria diligenciado Excel",
        "search": "conciliacion bancaria ejemplo",
        "fileUrl": "/media/uploads/files/1/RxHxYkHXDJPF9jli4OYlZ2w8YxgADZU82GK46yAXcgMSD1yw0D4KBtes9cKl.xlsx",
        "fileType": "excel",
        "kind": "list",
        "v2_name": "ConTabilizalo_CONCILIACION_DILIGENCIADO_V2.xlsx",
        "h1": "Formato de conciliación bancaria diligenciado en Excel",
        "seoTitle": "Conciliación bancaria diligenciada Excel gratis",
        "seoDesc": "Descarga un formato de conciliación bancaria ya estructurado (v2.0) para practicar el diligenciamiento paso a paso.",
        "keywords": ["conciliacion bancaria diligenciada", "ejemplo conciliacion excel"],
        "legal": "Ejemplo pedagógico. No uses cifras de muestra en declaraciones reales.",
        "how": [
            "Observa el flujo de partidas conciliatorias.",
            "Replica el esquema con tu extracto del mes.",
            "Documenta hallazgos (notas, cheques, etc.).",
        ],
        "columns": ["Partida", "Descripción", "Valor", "Efecto en saldo"],
    },
    {
        "id": "cuentas-pagar-cobrar",
        "slug": "plantilla-cuentas-por-pagar-y-cobrar-excel",
        "label": "Plantilla control cuentas por pagar y cobrar",
        "linkTitle": "Descarga gratis plantilla cuentas por pagar y cobrar Excel",
        "search": "cuentas por pagar cobrar vencimientos",
        "fileUrl": "/media/uploads/files/1/Xfn3ub07zouwFM19NjTAqIpmfroWZgxboINWL6chtkmGoXjAzbTd5bjUstZC.xlsx",
        "fileType": "excel",
        "kind": "list",
        "v2_name": "ConTabilizalo_CUENTAS_PAGAR_COBRAR_V2.xlsx",
        "h1": "Plantilla de cuentas por pagar y por cobrar en Excel",
        "seoTitle": "Plantilla cuentas por pagar y cobrar Excel gratis",
        "seoDesc": "Controla vencimientos de cartera y proveedores con la plantilla Excel v2.0 de cuentas por pagar y cobrar.",
        "keywords": ["cuentas por cobrar excel", "cuentas por pagar excel", "cartera excel"],
        "legal": "Control de cartera. Cruza con facturas electrónicas y extractos.",
        "how": [
            "Separa hojas o secciones de por cobrar y por pagar.",
            "Registra factura, tercero, vencimiento y saldo.",
            "Filtra vencidos para gestionar cobros y pagos.",
        ],
        "columns": ["Factura", "Tercero", "NIT", "Emisión", "Vence", "Valor", "Abonos", "Saldo", "Estado"],
    },
    {
        "id": "liquidacion-contrato",
        "slug": "plantilla-liquidacion-contrato-trabajo-excel",
        "label": "Plantilla liquidación de contrato de trabajo",
        "linkTitle": "Descarga gratis plantilla liquidación de contrato en Excel",
        "search": "liquidacion contrato laboral prestaciones",
        "fileUrl": "/media/uploads/files/1/vmT1KxT5uV7BtQ0Ugyh5WZbDnoDJmze8y9ANB9hAlTHSkEawZ74QozRJ69Tw.xls",
        "fileType": "excel",
        "kind": "form",
        "v2_name": "ConTabilizalo_LIQUIDACION_CONTRATO_V2.xlsx",
        "h1": "Plantilla liquidación de contrato de trabajo en Excel",
        "seoTitle": "Plantilla liquidación de contrato Excel gratis Colombia",
        "seoDesc": "Calcula cesantías, intereses, primas y vacaciones con la plantilla v2.0 de liquidación de contrato en Excel (referencia Colombia).",
        "keywords": ["liquidacion de contrato excel", "plantilla liquidacion laboral", "cesantias excel"],
        "legal": "Referencia CST. Confirma bases y topes vigentes; no reemplaza un liquidación oficial firmada.",
        "how": [
            "Datos del trabajador, fechas de ingreso y retiro.",
            "Salario base y conceptos a liquidar.",
            "Revisa totales antes de generar el documento de egreso.",
        ],
        "columns": ["Concepto", "Base", "Días / factor", "Valor"],
    },
    {
        "id": "vacaciones",
        "slug": "plantilla-calculo-vacaciones-excel-gratis",
        "label": "Plantilla cálculo de vacaciones en Excel",
        "linkTitle": "Descarga gratis plantilla cálculo de vacaciones Excel",
        "search": "vacaciones liquidacion laboral",
        "fileUrl": "/media/uploads/files/1/boJyPpYnbyV6IgQCWjER7IQKeTF5o1drFsWIV1yXXVRFcAhVsVh0jZyNhVEL.xlsx",
        "fileType": "excel",
        "kind": "form",
        "v2_name": "ConTabilizalo_VACACIONES_V2.xlsx",
        "h1": "Plantilla para cálculo de vacaciones en Excel",
        "seoTitle": "Plantilla cálculo de vacaciones Excel gratis",
        "seoDesc": "Descarga la plantilla v2.0 para calcular vacaciones en Excel según días causados y salario base (referencia Colombia).",
        "keywords": ["calculo vacaciones excel", "plantilla vacaciones laboral"],
        "legal": "Referencia laboral CST. Valida con la política interna y la norma vigente.",
        "how": [
            "Ingresa salario y periodo a liquidar.",
            "Indica días de vacaciones causados.",
            "Obtén el valor a pagar o descontar.",
        ],
        "columns": ["Concepto", "Detalle", "Valor"],
    },
    {
        "id": "certificado-retencion",
        "slug": "formato-certificado-retencion-en-la-fuente-excel",
        "label": "Formato certificado de retención en la fuente",
        "linkTitle": "Descarga gratis formato certificado retención en la fuente",
        "search": "certificado retefuente retencion",
        "fileUrl": "/media/uploads/files/1/DAV9cbIGTkrEvkD8RiuxskaiWldHy9KtnzhwmtUyovfjT4CtFkM1MX4Lf5yK.docx",
        "fileType": "word",
        "kind": "form",
        "v2_name": "ConTabilizalo_CERTIFICADO_RETENCION_V2.xlsx",
        "h1": "Formato certificado de retención en la fuente (Excel)",
        "seoTitle": "Formato certificado retención en la fuente Excel gratis",
        "seoDesc": "Descarga el formato v2.0 en Excel del certificado de retención en la fuente. Incluye versión clásica en Word.",
        "keywords": ["certificado retencion en la fuente", "formato retefuente", "certificado retencion excel"],
        "legal": "Modelo de apoyo. Usa los certificados oficiales o software cuando la DIAN o tu rol lo exijan.",
        "how": [
            "Datos del agente retenedor y del retenido.",
            "Concepto, base y valor retenido.",
            "Año gravable y firma.",
        ],
        "columns": ["Concepto", "Base gravable", "Tarifa", "Valor retenido"],
    },
    {
        "id": "carta-retencion",
        "slug": "formato-carta-retencion-empleados-excel",
        "label": "Formato carta retención a empleados",
        "linkTitle": "Descarga gratis formato carta retención en la fuente empleados",
        "search": "retencion empleados carta",
        "fileUrl": "/media/uploads/files/1/gAMM8GxCNgy1EsQbCYi038xLfZalQhfdjHrmKIkVTIDhA0vmMQcxr5Vy2gLt.doc",
        "fileType": "word",
        "kind": "form",
        "v2_name": "ConTabilizalo_CARTA_RETENCION_V2.xlsx",
        "h1": "Formato carta de retención en la fuente a empleados",
        "seoTitle": "Formato carta retención empleados Excel gratis",
        "seoDesc": "Plantilla v2.0 para armar la carta o resumen de retención a empleados. Disponible también la versión clásica.",
        "keywords": ["carta retencion empleados", "retencion en la fuente trabajadores"],
        "legal": "Documento interno / informativo. Contrasta con el certificado formal del periodo.",
        "how": [
            "Identifica empleado y periodo.",
            "Resume bases y retenciones.",
            "Entrega copia al trabajador.",
        ],
        "columns": ["Periodo", "Concepto", "Base", "Retención"],
    },
    {
        "id": "recibo-caja-menor",
        "slug": "formato-recibo-caja-menor-excel-gratis",
        "label": "Formato recibo de caja menor en Excel",
        "linkTitle": "Descarga gratis formato recibo de caja menor Excel",
        "search": "caja menor recibo formato",
        "fileUrl": "/media/uploads/files/1/fWVvVgLRfqqUyqCxP5nknla7a9FLu9fNuLLpbMibLQMPXD7YS3w7dRnfmv0X.xlsx",
        "fileType": "excel",
        "kind": "form",
        "v2_name": "ConTabilizalo_RECIBO_CAJA_MENOR_V2.xlsx",
        "h1": "Formato recibo de caja menor en Excel",
        "seoTitle": "Formato recibo de caja menor Excel gratis",
        "seoDesc": "Descarga el recibo de caja menor en Excel v2.0 para soportar gastos menores con claridad y control.",
        "keywords": ["recibo caja menor excel", "formato caja menor"],
        "legal": "Soporte de caja menor. Conserva facturas o documentos equivalentes del gasto.",
        "how": [
            "Número de recibo y fecha.",
            "Beneficiario, concepto y valor.",
            "Vo.Bo. del responsable de caja menor.",
        ],
        "columns": ["Concepto", "Soporte", "Valor"],
    },
    {
        "id": "arqueo-caja",
        "slug": "formato-arqueo-caja-menor-excel-gratis",
        "label": "Formato arqueo de caja menor",
        "linkTitle": "Descarga gratis formato arqueo de caja menor Excel",
        "search": "arqueo caja menor",
        "fileUrl": "/media/uploads/files/1/z037l6EU4RLPwK80qmQw3Qea2c4JRV71QtiAfWT9HdG7qb477P61Nu9oOLHz.xls",
        "fileType": "excel",
        "kind": "form",
        "v2_name": "ConTabilizalo_ARQUEO_CAJA_MENOR_V2.xlsx",
        "h1": "Formato de arqueo de caja menor en Excel",
        "seoTitle": "Formato arqueo de caja menor Excel gratis",
        "seoDesc": "Plantilla v2.0 para arqueo de caja menor: efectivo contado vs saldo teórico y diferencias.",
        "keywords": ["arqueo de caja menor", "formato arqueo excel"],
        "legal": "Control interno. Documenta sobrantes o faltantes según tu política.",
        "how": [
            "Cuenta billetes y monedas.",
            "Compara con el saldo teórico de la caja.",
            "Registra diferencia y responsables.",
        ],
        "columns": ["Denominación", "Cantidad", "Subtotal"],
    },
    {
        "id": "arqueo-reembolso",
        "slug": "formato-arqueo-reembolso-caja-menor-excel",
        "label": "Formato arqueo y reembolso de caja menor",
        "linkTitle": "Descarga gratis formato arqueo reembolso caja menor Excel",
        "search": "reembolso caja menor arqueo",
        "fileUrl": "/media/uploads/files/1/bS4zERysNAoPHrFTL0Oe3uRSDNr3a7veGvdUpPOSedrNMfdgsQaC6X7iVchd.xls",
        "fileType": "excel",
        "kind": "form",
        "v2_name": "ConTabilizalo_ARQUEO_REEMBOLSO_CAJA_MENOR_V2.xlsx",
        "h1": "Formato de arqueo y reembolso de caja menor",
        "seoTitle": "Arqueo y reembolso de caja menor Excel gratis",
        "seoDesc": "Descarga la plantilla v2.0 para arqueo y solicitud de reembolso de caja menor en Excel.",
        "keywords": ["reembolso caja menor", "arqueo reembolso excel"],
        "legal": "Soporte de reembolso interno. Adjunta comprobantes de gasto.",
        "how": [
            "Lista gastos del periodo de caja menor.",
            "Calcula el reembolso necesario para reponer el fondo.",
            "Adjunta soportes y solicita aprobación.",
        ],
        "columns": ["Fecha", "Recibo", "Concepto", "Valor"],
    },
    {
        "id": "kardex",
        "slug": "formato-kardex-inventarios-excel-gratis",
        "label": "Formato tarjeta kardex de inventarios",
        "linkTitle": "Descarga gratis formato kardex inventarios en Excel",
        "search": "kardex inventario tarjeta",
        "fileUrl": "/media/uploads/files/1/HTIY98Gi0ZiGSDtF43WvJpRULjSTuxu994yvxJOi1EzOQt9xVO8bLm7LN1ic.xlsx",
        "fileType": "excel",
        "kind": "list",
        "v2_name": "ConTabilizalo_KARDEX_INVENTARIOS_V2.xlsx",
        "h1": "Formato tarjeta kardex de inventarios en Excel",
        "seoTitle": "Formato kardex inventarios Excel gratis",
        "seoDesc": "Lleva el kardex de entradas, salidas y saldos con la plantilla Excel v2.0 de Contabilizalo.",
        "keywords": ["kardex excel", "tarjeta kardex inventarios", "control inventarios"],
        "legal": "Control de inventarios. Método (PEPS/promedio) según tu política contable.",
        "how": [
            "Una tarjeta (hoja o bloque) por producto.",
            "Registra entradas y salidas con costo unitario.",
            "Mantén el saldo en unidades y valor.",
        ],
        "columns": ["Fecha", "Detalle", "Entrada cant.", "Entrada valor", "Salida cant.", "Salida valor", "Saldo cant.", "Saldo valor"],
    },
    {
        "id": "documento-equivalente",
        "slug": "formato-documento-equivalente-factura-excel",
        "label": "Formato documento equivalente a factura",
        "linkTitle": "Descarga gratis formato documento equivalente a factura Excel",
        "search": "documento equivalente factura",
        "fileUrl": "/media/uploads/files/1/zOW4sXsb7lLwaoxfgJQPa7qYYho7egKzXWK726d8WdfYOZVq2Up9EuGwwxeu.xlsx",
        "fileType": "excel",
        "kind": "form",
        "v2_name": "ConTabilizalo_DOCUMENTO_EQUIVALENTE_V2.xlsx",
        "h1": "Formato de documento equivalente a factura en Excel",
        "seoTitle": "Documento equivalente a factura Excel gratis",
        "seoDesc": "Plantilla v2.0 de documento equivalente / soporte. Úsala como guía; verifica si tu caso exige documento electrónico DIAN.",
        "keywords": ["documento equivalente a factura", "formato documento equivalente"],
        "legal": "La normativa distingue documento equivalente y documento soporte. Confirma el tipo aplicable en la DIAN.",
        "how": [
            "Identifica si tu operación admite equivalente o requiere factura electrónica.",
            "Completa partes, detalle y valores.",
            "Conserva el soporte según tu obligación.",
        ],
        "columns": ["#", "Descripción", "Cant.", "Valor"],
    },
    {
        "id": "nota-credito-debito",
        "slug": "formato-nota-credito-debito-excel-gratis",
        "label": "Formato nota crédito y débito en Excel",
        "linkTitle": "Descarga gratis formato nota crédito y débito Excel",
        "search": "nota credito debito contable",
        "fileUrl": "/media/uploads/files/1/DdkelVhpHSS1ETJnk58RqENsPf7bMAfFNStwgclElYjTUqJgXO7AEHoTjxDB.xlsx",
        "fileType": "excel",
        "kind": "form",
        "v2_name": "ConTabilizalo_NOTA_CREDITO_DEBITO_V2.xlsx",
        "h1": "Formato nota crédito y nota débito en Excel",
        "seoTitle": "Formato nota crédito y débito Excel gratis",
        "seoDesc": "Descarga plantillas v2.0 para notas crédito y débito en Excel: devoluciones, descuentos y ajustes.",
        "keywords": ["nota credito excel", "nota debito excel", "formato nota credito"],
        "legal": "En facturación electrónica las notas tienen reglas DIAN propias. Esta plantilla es de apoyo contable/pedagógico.",
        "how": [
            "Elige si es crédito o débito.",
            "Referencia la factura origen.",
            "Detalle el ajuste y el valor.",
        ],
        "columns": ["#", "Descripción", "Cant.", "Valor", "IVA"],
    },
    {
        "id": "puc",
        "slug": "plan-unico-de-cuentas-puc-excel-gratis",
        "label": "Plan único de cuentas (PUC) en Excel",
        "linkTitle": "Descarga gratis plan único de cuentas PUC Excel",
        "search": "puc plan cuentas contables",
        "fileUrl": "/media/uploads/files/1/WAW18YIru05gfNGJDe9gxtva22h1lL04nDCC7rTPNEAiKGfpsN2G3DtcPkPl.xlsx",
        "fileType": "excel",
        "kind": "list",
        "v2_name": "ConTabilizalo_PUC_V2.xlsx",
        "h1": "Plan único de cuentas (PUC) en Excel",
        "seoTitle": "PUC plan único de cuentas Excel gratis",
        "seoDesc": "Descarga el PUC en Excel v2.0 para consultar y adaptar tu catálogo de cuentas contables.",
        "keywords": ["puc excel", "plan unico de cuentas", "catalogo de cuentas excel"],
        "legal": "Referencia de catálogo. Ajusta a NIIF para pymes / política de tu entidad.",
        "how": [
            "Busca la cuenta por código o nombre.",
            "Marca las cuentas que usa tu empresa.",
            "Exporta el subconjunto a tu software contable.",
        ],
        "columns": ["Código", "Nombre de la cuenta", "Clase", "Naturaleza", "Uso"],
    },
    {
        "id": "certificacion-independiente",
        "slug": "formato-certificacion-laboral-independiente-excel",
        "label": "Formato certificación laboral independiente",
        "linkTitle": "Descarga gratis formato certificación independiente Word",
        "search": "certificacion independiente empleados",
        "fileUrl": "/media/uploads/files/1/ounwc6FFGS3gNKatdqvuk34TgnyQoAK5moJijKsaGs67dkoFUoNuGQJfCVfk.doc",
        "fileType": "word",
        "kind": "form",
        "v2_name": "ConTabilizalo_CERTIFICACION_INDEPENDIENTE_V2.xlsx",
        "h1": "Formato de certificación laboral / independiente",
        "seoTitle": "Formato certificación independiente Excel gratis",
        "seoDesc": "Plantilla v2.0 para armar certificaciones laborales o de independiente. Incluye versión clásica descargable.",
        "keywords": ["certificacion laboral formato", "certificacion independiente"],
        "legal": "Modelo orientativo. Adapta el texto a la realidad contractual y firma quien corresponda.",
        "how": [
            "Datos de quien certifica y del interesado.",
            "Periodo, funciones o tipo de vínculo.",
            "Ciudad, fecha y firma.",
        ],
        "columns": ["Campo", "Información"],
    },
]

# Macros / utilidades: v2 = copia idéntica del archivo real (nunca guía vacía).
# Tupla: id, slug, label, linkTitle, search, fileUrl, fileType, v2_name, blurb, hubSection
MACRO_SPECS = [
    ("macro-renombrar", "macro-excel-renombrar-archivos-imagenes", "Macro Excel renombrar archivos e imágenes", "Descarga gratis macro Excel renombrar archivos e imágenes", "macro renombrar archivos imagenes vba", "/media/uploads/files/1/Pg5uY5t6RPkoGh1Aw2IhOH4MBeZIE78QL0pgBaMszohTQlm4FlkaSSlURZ7c.xlsm", "excel", "ConTabilizalo_MACRO_RENOMBRAR_V2.xlsm", "Renombra lotes de archivos o imágenes desde Excel con VBA.", "macros"),
    ("macro-pdfs", "macro-excel-guardar-pdfs-en-lote", "Macro Excel guardar PDFs en bloque", "Descarga gratis macro Excel guardar PDFs en lote", "macro pdf lote excel vba", "/media/uploads/files/1/K68uRiB688EHnVybjGNfkNGq3ZHBg6rDKed0TE4Pms4xwUeDsvWqCb318bGO.xlsm", "excel", "ConTabilizalo_MACRO_PDFS_V2.xlsm", "Guarda hojas o rangos como PDF en lote.", "macros"),
    ("macro-mayusculas-excel", "macro-excel-mayusculas-minusculas", "Macro Excel mayúsculas a minúsculas", "Descarga gratis macro Excel convertir mayúsculas a minúsculas", "macro mayusculas minusculas excel", "/media/uploads/files/1/1N5RSpOHhrFdIf2bJReYO5e5RTrq8IDXnSOJUYZaV2Wx2KK4sd0xzNnU7tzI.xlsm", "excel", "ConTabilizalo_MACRO_MAYUSCULAS_V2.xlsm", "Convierte texto entre mayúsculas y minúsculas.", "macros"),
    ("macro-extraer-numeros", "macro-excel-extraer-numeros-de-texto", "Macro Excel extraer números de texto", "Descarga gratis macro Excel extraer números de celdas", "macro extraer numeros texto", "/media/uploads/files/1/P0kZzPabsX344wq8akCmVlqaHXQpeQYeSz4qqtsatTVzDSaA0XumNqVj8GtA.xlsm", "excel", "ConTabilizalo_MACRO_EXTRAER_NUMEROS_V2.xlsm", "Extrae dígitos de cadenas de texto.", "macros"),
    ("macro-hojas-excel", "macro-excel-separar-hojas-en-archivos", "Macro Excel: cada hoja en un archivo", "Descarga gratis macro Excel convertir hojas en archivos", "macro separar hojas libros", "/media/uploads/files/1/WhuM7TZFXJZ3BdIaryrXsGoVSeucRIZIzJgUMFszX3Kxi6dBXvWTNXuZon55.xlsm", "excel", "ConTabilizalo_MACRO_HOJAS_ARCHIVOS_V2.xlsm", "Exporta cada hoja a un libro independiente.", "macros"),
    ("macro-menu", "macro-excel-menu-personalizado-vba", "Macro menú personalizado Excel (VBA)", "Descarga gratis macro menú personalizado Excel VBA", "menu personalizado vba ventana flotante", "/media/uploads/files/1/3rOEUvA2bJLLaJiWCKUcN0suwC9RwKEeUGq6gkq9vwp26M0rzpKcMtKRUk24.xlsm", "excel", "ConTabilizalo_MACRO_MENU_VBA_V2.xlsm", "Menú flotante personalizado con VBA.", "macros"),
    ("extraer-numeros-sin-macros", "excel-extraer-numeros-sin-macros", "Excel: extraer números de textos sin macros", "Descarga gratis Excel extraer números de textos sin macros", "extraer numeros textos formulas excel sin macros", "/media/uploads/files/1/0PMuRCIXtVn0lt7nkm6SWyEN0DsWwPjEYtkmrUqUOoKYxBly1ug378d5mo2U.xlsx", "excel", "ConTabilizalo_EXTRAER_NUMEROS_SIN_MACROS_V2.xlsx", "Usa fórmulas para extraer números sin VBA.", "plantillas"),
    ("palabras-aleatorias", "excel-generar-palabras-aleatorias-sin-macros", "Excel: generar palabras aleatorias", "Descarga gratis Excel generar palabras aleatorias sin macros", "palabras aleatorias random excel", "/media/uploads/files/1/3QsQC4PUIJbQmcEg2OqYuGmTpVPejYEEGsa2hS60nATi7AC7s1nKhdTJEC49.xlsx", "excel", "ConTabilizalo_PALABRAS_ALEATORIAS_V2.xlsx", "Genera palabras o cadenas aleatorias con fórmulas.", "plantillas"),
]


def ensure_category(cats: list[dict]) -> dict:
    for c in cats:
        if (c.get("slug") or {}).get("current") == CAT_SLUG:
            c["title"] = "Descargas"
            c["seoTitle"] = "Descargas de formatos y plantillas Excel gratis"
            c["seoDescription"] = (
                "Formatos y plantillas Excel gratis: factura, nómina, recibos, conciliación, macros y más. "
                "Guías claras para descargar y usar en Contabilizalo.com."
            )
            c["description"] = (
                "<p>Sección de <strong>descargas gratis</strong>: cada artículo explica un formato o plantilla "
                "y te lleva a la versión actualizada. Ideal para encontrar recursos por intención de búsqueda.</p>"
            )
            return c
    cat = {
        "_id": "category-descargas",
        "title": "Descargas",
        "slug": {"_type": "slug", "current": CAT_SLUG},
        "description": (
            "<p>Sección de <strong>descargas gratis</strong>: cada artículo explica un formato o plantilla "
            "y te lleva a la versión actualizada. Ideal para encontrar recursos por intención de búsqueda.</p>"
        ),
        "seoTitle": "Descargas de formatos y plantillas Excel gratis",
        "seoDescription": (
            "Formatos y plantillas Excel gratis: factura, nómina, recibos, conciliación, macros y más. "
            "Guías claras para descargar y usar en Contabilizalo.com."
        ),
    }
    cats.append(cat)
    return cat


def build_v2_xlsx(spec: dict, out: Path) -> None:
    if spec.get("reuse_v2"):
        return
    if not spec.get("v2_name"):
        return
    wb = Workbook()
    ws = wb.active
    ws.title = "Formato"
    ws.sheet_view.showGridLines = False
    for i, w in enumerate([3, 14, 22, 18, 12, 14, 14, 12, 14, 14], start=1):
        ws.column_dimensions[chr(64 + i) if i <= 26 else "A"].width = w
    # simpler widths
    from openpyxl.utils import get_column_letter

    for i in range(1, 11):
        ws.column_dimensions[get_column_letter(i)].width = [3, 12, 28, 14, 12, 14, 12, 12, 14, 14][i - 1]

    ws.merge_cells("B1:I1")
    ws["B1"].value = f"ConTabilizalo.com  ·  {spec['label']}  ·  v2.0"
    ws["B1"].font = font(9, True, WHITE)
    ws["B1"].fill = fill(NAVY)

    ws.merge_cells("B2:I2")
    ws["B2"].value = spec["h1"]
    ws["B2"].font = font(16, True, NAVY)

    ws.merge_cells("B3:I3")
    ws["B3"].value = spec["legal"] + " Descarga: contabilizalo.com/descargas"
    ws["B3"].font = font(8, False, AMBER_TXT, True)
    ws["B3"].fill = fill(AMBER)
    ws["B3"].alignment = Alignment(wrap_text=True)
    ws.row_dimensions[3].height = 36

    ws.merge_cells("B5:C5")
    ws["B5"].value = "Empresa / Responsable"
    ws["B5"].font = font(9, True, MUTED)
    ws.merge_cells("D5:F5")
    ws["D5"].value = ""
    ws["D5"].border = thin
    ws["D5"].fill = fill(SOFT)

    ws["G5"].value = "Fecha"
    ws["G5"].font = font(9, True, MUTED)
    ws.merge_cells("H5:I5")
    ws["H5"].value = "AAAA-MM-DD"
    ws["H5"].border = thin
    ws["H5"].fill = fill(SOFT)

    ws.merge_cells("B6:C6")
    ws["B6"].value = "NIT / Documento"
    ws["B6"].font = font(9, True, MUTED)
    ws.merge_cells("D6:F6")
    ws["D6"].border = thin
    ws["D6"].fill = fill(SOFT)

    ws["G6"].value = "No."
    ws["G6"].font = font(9, True, MUTED)
    ws.merge_cells("H6:I6")
    ws["H6"].border = thin
    ws["H6"].fill = fill(SOFT)

    cols = spec.get("columns") or ["Detalle", "Valor"]
    header_row = 8
    for i, col in enumerate(cols):
        cell = ws.cell(header_row, 2 + i, col)
        cell.font = font(9, True, WHITE)
        cell.fill = fill(SKY)
        cell.border = thin
        cell.alignment = Alignment(horizontal="center")

    for r in range(9, 21):
        for i in range(len(cols)):
            cell = ws.cell(r, 2 + i, None)
            cell.border = thin
            if r >= 11:
                cell.fill = fill(SOFT)

    # Totals hint
    last_col = 1 + len(cols)
    ws.cell(22, last_col - 1, "TOTAL").font = font(11, True, WHITE)
    ws.cell(22, last_col - 1).fill = fill(NAVY)
    ws.cell(22, last_col, 0).font = font(12, True, WHITE)
    ws.cell(22, last_col).fill = fill(NAVY)
    ws.cell(22, last_col).number_format = '"$"#,##0'

    ins = wb.create_sheet("Instrucciones")
    ins["B1"] = f"Cómo usar · {spec['label']} v2.0"
    ins["B1"].font = font(14, True, NAVY)
    ins.merge_cells("B1:D1")
    ins["B3"] = "Pasos"
    ins["B3"].font = font(12, True, SKY)
    for i, step in enumerate(spec.get("how") or [], start=1):
        ins[f"B{3+i}"] = f"{i}. {step}"
        ins[f"B{3+i}"].alignment = Alignment(wrap_text=True)
        ins.row_dimensions[3 + i].height = 28
    ins["B12"] = "Norma / aviso"
    ins["B12"].font = font(12, True, SKY)
    ins["B13"] = spec["legal"]
    ins["B13"].alignment = Alignment(wrap_text=True)
    ins.merge_cells("B13:D15")
    ins["B17"] = "Más formatos: https://contabilizalo.com/descargas"
    ins["B17"].font = font(10, False, SKY)
    for col in "ABCD":
        ins.column_dimensions[col].width = 22 if col != "B" else 70

    out.parent.mkdir(parents=True, exist_ok=True)
    wb.save(out)


def republish_as_v2(source_url: str, out: Path) -> None:
    """Copia el archivo real (xlsm/txt/xlsx) a /downloads como v2. No crear guías vacías."""
    src = MEDIA_ROOT / source_url.lstrip("/")
    if not src.exists():
        raise FileNotFoundError(f"No existe el archivo fuente para v2: {src}")
    out.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, out)


def article_html(spec: dict, v2_path: str | None) -> str:
    steps = "".join(f"<li>{s}</li>" for s in spec.get("how") or [])
    kw = spec["label"]
    return f"""
<p>Descarga gratis el <strong>{kw}</strong> actualizado (v2.0) y la versión clásica. Esta guía está pensada para que encuentres el archivo rápido, lo uses con claridad y refuerces buenas prácticas contables o de Excel en Colombia.</p>
<p>En Contabilizalo priorizamos recursos útiles para búsquedas orgánicas: instrucciones directas, plantillas listas y avisos legales cuando aplican. El botón <strong>Descargar</strong> abre las versiones disponibles (la más reciente arriba).</p>
<p><a href="/descargas" title="{spec['linkTitle']}">Ir a la página de descargas</a> o usa el bloque de recursos al final de este artículo.</p>
<h2>Qué incluye la versión 2.0</h2>
<p>La v2.0 mejora claridad, campos útiles y una hoja de instrucciones. Está pensada para móvil y escritorio al consultar esta guía, y para imprimir o editar en Excel en el computador.</p>
<p><strong>Aviso:</strong> {spec['legal']}</p>
<h2>Cómo usarlo paso a paso</h2>
<ol>{steps}</ol>
<h2>Versión clásica (1.0)</h2>
<p>Conservamos el archivo histórico para quienes ya lo conocían o necesitan compararlo. Ambas versiones se descargan con el nombre <code>ConTabilizalo_NOMBRE_FECHA.ext</code>.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Dónde descargo el archivo?</h3>
<p>En <a href="/descargas">/descargas</a> o en la sección «Recursos descargables» de este mismo artículo. Elige v2.0 (recomendada) o v1.0.</p>
<h3>¿Sirve para Colombia?</h3>
<p>Sí: los textos y campos siguen prácticas y referencias normativas colombianas cuando el formato es contable o laboral. Siempre valida la norma vigente.</p>
<h3>¿Hay más plantillas?</h3>
<p>Sí. En el menú lateral (o en la categoría Descargas) puedes navegar al resto de formatos: factura, nómina, recibos, conciliación, macros y más.</p>
<h2>Descarga ahora</h2>
<p>Pulsa <strong>Descargar</strong>, elige la versión y guarda el archivo. Si esta guía te ayudó, explora otras plantillas de la sección de descargas para seguir optimizando tu operación.</p>
""".strip()


def ts_escape(s: str) -> str:
    return s.replace("\\", "\\\\").replace("'", "\\'")


def emit_catalog_ts(entries: list[dict]) -> str:
    lines = [
        "/**",
        " * Tabla de control de /descargas.",
        " * Generada/actualizada por scripts/build-downloads-hub.py",
        " * Orden = relevancia de búsqueda. versions = modal v2 arriba / v1 abajo.",
        " *",
        " * Año SEO: `getFormatYear()` en `lib/formatYear.ts` (CTAs/meta lo añaden solos).",
        " * No poner el año en `postSlug`.",
        " */",
        "export { FORMAT_YEAR, getFormatYear } from './formatYear';",
        "export interface DownloadCatalogVersion {",
        "  id: string;",
        "  version: string;",
        "  label: string;",
        "  description: string;",
        "  fileUrl: string;",
        "  fileType?: 'excel' | 'pdf' | 'zip' | 'word' | 'ppt' | 'txt';",
        "  linkTitle?: string;",
        "  recommended?: boolean;",
        "  badge?: string;",
        "}",
        "",
        "export interface DownloadCatalogEntry {",
        "  id: string;",
        "  postSlug: string;",
        "  fileUrl: string;",
        "  label: string;",
        "  linkTitle: string;",
        "  search?: string;",
        "  articleTitle?: string;",
        "  /** Sección en /descargas (la búsqueda ignora esto y mezcla todo). */",
        "  hubSection?: 'plantillas' | 'macros';",
        "  versions?: readonly DownloadCatalogVersion[];",
        "}",
        "",
        "export const DOWNLOADS_CATALOG: readonly DownloadCatalogEntry[] = [",
    ]
    for e in entries:
        lines.append("  {")
        lines.append(f"    id: '{e['id']}',")
        lines.append(f"    postSlug: '{e['postSlug']}',")
        lines.append(f"    articleTitle: '{ts_escape(e['articleTitle'])}',")
        lines.append(f"    fileUrl: '{e['fileUrl']}',")
        lines.append(f"    label: '{ts_escape(e['label'])}',")
        lines.append(f"    linkTitle: '{ts_escape(e['linkTitle'])}',")
        lines.append(f"    search: '{ts_escape(e.get('search') or '')}',")
        if e.get("hubSection"):
            lines.append(f"    hubSection: '{e['hubSection']}',")
        if e.get("versions"):
            lines.append("    versions: [")
            for v in e["versions"]:
                lines.append("      {")
                lines.append(f"        id: '{v['id']}',")
                lines.append(f"        version: '{v['version']}',")
                lines.append(f"        label: '{ts_escape(v['label'])}',")
                lines.append(f"        description: '{ts_escape(v['description'])}',")
                lines.append(f"        fileUrl: '{v['fileUrl']}',")
                lines.append(f"        fileType: '{v['fileType']}',")
                if v.get("recommended"):
                    lines.append("        recommended: true,")
                if v.get("badge"):
                    lines.append(f"        badge: '{ts_escape(v['badge'])}',")
                if v.get("linkTitle"):
                    lines.append(f"        linkTitle: '{ts_escape(v['linkTitle'])}',")
                lines.append("      },")
            lines.append("    ],")
        lines.append("  },")
    lines += [
        "] as const;",
        "",
        "const BY_FILE_URL = new Map(",
        "  DOWNLOADS_CATALOG.map((e) => [e.fileUrl.replace(/\\/+$/, ''), e])",
        ");",
        "",
        "export function findCatalogEntryByFileUrl(",
        "  fileUrl: string | undefined | null",
        "): DownloadCatalogEntry | undefined {",
        "  if (!fileUrl) return undefined;",
        "  const key = fileUrl.trim().replace(/\\/+$/, '');",
        "  return BY_FILE_URL.get(key);",
        "}",
        "",
        "export function findCatalogEntryByPostSlug(",
        "  slug: string | undefined | null",
        "): DownloadCatalogEntry | undefined {",
        "  if (!slug) return undefined;",
        "  return DOWNLOADS_CATALOG.find((e) => e.postSlug === slug);",
        "}",
        "",
        "export function catalogFileUrlSet(): Set<string> {",
        "  return new Set(DOWNLOADS_CATALOG.map((e) => e.fileUrl.replace(/\\/+$/, '')));",
        "}",
        "",
        "/** Ítems del rail lateral (categoría Descargas). */",
        "export function downloadsNavItems(): { slug: string; title: string; id: string }[] {",
        "  return DOWNLOADS_CATALOG.map((e) => ({",
        "    id: e.id,",
        "    slug: e.postSlug,",
        "    title: e.articleTitle || e.label,",
        "  }));",
        "}",
        "",
    ]
    return "\n".join(lines)


def main() -> None:
    posts: list[dict] = json.loads(POSTS_PATH.read_text(encoding="utf-8"))
    cats: list[dict] = json.loads(CATS_PATH.read_text(encoding="utf-8"))
    cat = ensure_category(cats)
    author = next(p["author"] for p in posts if p.get("author"))
    # Nota: tras crear posts, regenerar portadas semánticas con:
    #   python scripts/generate-featured-covers.py
    # (banco curado en scripts/cover-stock-map.json; opcional --pixabay / --unsplash)
    featured = {
        "_type": "image",
        "url": "/media/images/86d50748cdc671a81f57ac8fd7c16c81.jpg",
        "alt": "Descargas Contabilizalo",
    }
    max_legacy = max((p.get("legacyId") or 0) for p in posts)
    by_slug = {(p.get("slug") or {}).get("current"): p for p in posts}

    all_specs: list[dict] = list(SPECS)
    for mid, slug, label, link, search, file_url, ftype, v2_name, blurb, hub_section in MACRO_SPECS:
        is_macro_hub = hub_section == "macros"
        all_specs.append(
            {
                "id": mid,
                "slug": slug,
                "label": label,
                "linkTitle": link,
                "search": search,
                "fileUrl": file_url,
                "fileType": ftype,
                "kind": "macro",
                "hubSection": hub_section,
                "v2_name": v2_name,
                "h1": label,
                "seoTitle": f"{label} | Descargar gratis",
                "seoDesc": (
                    f"Descarga {label.lower()} en Contabilizalo. "
                    f"{'Archivo funcional v2.0' if is_macro_hub else 'Plantilla v2.0'} y versión clásica. {blurb}"
                ),
                "keywords": [search, label.lower(), "descargar excel gratis"],
                "legal": (
                    "Utilidad de productividad en Excel. Active las macros para poder usarlas."
                    if is_macro_hub
                    else "Plantilla de utilidad en Excel (sin macros). Adapta fórmulas a tu caso."
                ),
                "how": [
                    "Descarga la v2.0 o la clásica desde el modal.",
                    blurb,
                    "Prueba primero en una copia del archivo.",
                ],
                "columns": ["Paso", "Detalle"],
                "macro_blurb": blurb,
            }
        )

    catalog_entries: list[dict] = []
    now = "2026-12-09 15:00:00"

    for spec in all_specs:
        slug = spec["slug"]
        v2_rel = None
        if spec.get("v2_name"):
            v2_rel = f"/downloads/{spec['v2_name']}"
            out = DOWNLOADS_DIR / spec["v2_name"]
            if spec.get("kind") == "macro":
                republish_as_v2(spec["fileUrl"], out)
            else:
                build_v2_xlsx(spec, out)

        versions = []
        if v2_rel:
            is_republish = spec.get("kind") == "macro"
            versions.append(
                {
                    "id": f"{spec['id']}-v2",
                    "version": "2.0",
                    "label": (
                        "Archivo con macros"
                        if is_republish and spec.get("hubSection") == "macros" and spec["fileType"] != "txt"
                        else "Código VBA"
                        if is_republish and spec["fileType"] == "txt"
                        else "Archivo funcional"
                        if is_republish
                        else (spec.get("v2Label") or spec.get("label") or "Plantilla Excel v2.0")
                    ),
                    "description": (
                        "Archivo funcional Contabilizalo (.xlsm/.txt). "
                        "Active las macros para poder usarlas; trabaja sobre una copia."
                        if is_republish and spec.get("hubSection") == "macros"
                        else "Plantilla Contabilizalo v2.0."
                        if is_republish
                        else "Versión 2.0: más clara, con instrucciones y enfoque Colombia / uso práctico."
                    ),
                    "fileUrl": v2_rel,
                    "fileType": spec["fileType"] if is_republish else "excel",
                    "recommended": True,
                    "badge": "Recomendada",
                    "linkTitle": f"{spec['linkTitle']} v2.0",
                }
            )
        # ADMIX package: v2 = same zip labeled vigente
        if spec["id"] == "admix-inventarios":
            versions = [
                {
                    "id": "admix-v2",
                    "version": "2.0",
                    "label": "Paquete vigente ADMIX",
                    "description": "ZIP actual de la plantilla ADMIX con recursos de inventarios.",
                    "fileUrl": spec["fileUrl"],
                    "fileType": "zip",
                    "recommended": True,
                    "badge": "Recomendada",
                    "linkTitle": spec["linkTitle"],
                }
            ]

        versions.append(
            {
                "id": f"{spec['id']}-v1",
                "version": "1.0",
                "label": "Versión clásica",
                "description": "Archivo histórico original de Contabilizalo.",
                "fileUrl": spec["fileUrl"],
                "fileType": spec["fileType"] if spec["fileType"] != "zip" else "zip",
                "linkTitle": f"{spec['linkTitle']} versión 1.0",
            }
        )

        # Fix fileType for word entries in versions v1
        if spec["fileType"] == "word":
            versions[-1]["fileType"] = "word"
        if spec["fileType"] == "txt":
            versions[-1]["fileType"] = "txt"

        entry = {
            "id": spec["id"],
            "postSlug": slug,
            "articleTitle": spec["h1"],
            "fileUrl": spec["fileUrl"],
            "label": spec["label"],
            "linkTitle": spec["linkTitle"],
            "search": spec["search"],
            "versions": versions,
        }
        if spec.get("hubSection"):
            entry["hubSection"] = spec["hubSection"]
        catalog_entries.append(entry)

        existing = by_slug.get(slug)
        body = article_html(spec, v2_rel)
        if existing:
            existing["title"] = spec["h1"]
            existing["seoTitle"] = spec["seoTitle"][:60]
            existing["seoDescription"] = spec["seoDesc"][:160]
            existing["seoKeywords"] = spec["keywords"]
            existing["bodyHtml"] = body
            existing["category"] = cat
            existing["status"] = "publish"
            existing["_updatedAt"] = now
            existing["downloadableFiles"] = [
                {
                    "_key": f"{existing.get('_id', 'x')}-dl0",
                    "_type": "downloadableFile",
                    "title": spec["label"],
                    "fileUrl": spec["fileUrl"],
                    "fileType": "excel" if spec["fileType"] in ("excel", "zip") else spec["fileType"],
                    "downloads": (existing.get("downloadableFiles") or [{}])[0].get("downloads", 0)
                    if existing.get("downloadableFiles")
                    else 0,
                }
            ]
            if spec["fileType"] == "zip":
                existing["downloadableFiles"][0]["fileType"] = "excel"  # zip handled as excel|zip in types
                existing["downloadableFiles"][0]["fileType"] = "zip"
        else:
            max_legacy += 1
            post = {
                "_id": f"post-{max_legacy}",
                "_type": "post",
                "legacyId": max_legacy,
                "title": spec["h1"],
                "slug": {"_type": "slug", "current": slug},
                "status": "publish",
                "publishedAt": now,
                "_updatedAt": now,
                "seoTitle": spec["seoTitle"][:60],
                "seoDescription": spec["seoDesc"][:160],
                "seoKeywords": spec["keywords"],
                "category": cat,
                "author": author,
                "featuredImage": {**featured, "alt": spec["h1"]},
                "bodyHtml": body,
                "downloadableFiles": [
                    {
                        "_key": f"f{max_legacy}-0",
                        "_type": "downloadableFile",
                        "title": spec["label"],
                        "fileUrl": spec["fileUrl"],
                        "fileType": "zip"
                        if spec["fileType"] == "zip"
                        else ("word" if spec["fileType"] == "word" else ("txt" if spec["fileType"] == "txt" else "excel")),
                        "downloads": 0,
                    }
                ],
                "videos": [],
                "relatedPosts": [],
            }
            posts.append(post)
            by_slug[slug] = post

    CATS_PATH.write_text(json.dumps(cats, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    POSTS_PATH.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    CATALOG_TS.write_text(emit_catalog_ts(catalog_entries), encoding="utf-8")
    print(f"category={CAT_SLUG} posts_specs={len(all_specs)} catalog={len(catalog_entries)}")


if __name__ == "__main__":
    main()
