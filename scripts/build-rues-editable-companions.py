# -*- coding: utf-8 -*-
"""
1) Activa NeedAppearances en PDFs que sí tienen AcroForm.
2) Genera Word editables Contabilizalo para los PDF oficiales que NO son rellenables.
3) Actualiza catálogo (RUES + otras entidades) para priorizar lo editable.
"""
from __future__ import annotations

import json
import re
from datetime import datetime
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt, RGBColor
from pypdf import PdfReader, PdfWriter
from pypdf.generic import BooleanObject, NameObject

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads"
CATALOG = ROOT / "lib" / "downloadsCatalog.ts"
POSTS = ROOT / "public" / "data" / "posts.json"
YEAR = datetime.now().year
NOW = datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def enable_need_appearances(path: Path) -> None:
    reader = PdfReader(str(path))
    if not reader.get_fields():
        print("skip (no fields)", path.name)
        return
    writer = PdfWriter()
    writer.append(reader)
    root = writer._root_object
    if "/AcroForm" not in root:
        print("skip (no AcroForm)", path.name)
        return
    acro = root["/AcroForm"].get_object()
    acro[NameObject("/NeedAppearances")] = BooleanObject(True)
    tmp = path.with_suffix(".tmp.pdf")
    with tmp.open("wb") as f:
        writer.write(f)
    tmp.replace(path)
    print("NeedAppearances", path.name, "fields", len(reader.get_fields() or {}))


def add_heading(doc: Document, text: str, level: int = 1) -> None:
    h = doc.add_heading(text, level=level)
    for run in h.runs:
        run.font.color.rgb = RGBColor(0x0F, 0x27, 0x44)


def add_field_row(doc: Document, label: str) -> None:
    p = doc.add_paragraph()
    run = p.add_run(f"{label}: ")
    run.bold = True
    run.font.size = Pt(11)
    blank = p.add_run("_______________________________________________")
    blank.font.size = Pt(11)
    blank.font.color.rgb = RGBColor(0x94, 0xA3, 0xB8)


def add_yes_no(doc: Document, label: str) -> None:
    p = doc.add_paragraph()
    run = p.add_run(f"{label}: ")
    run.bold = True
    p.add_run("☐ Sí    ☐ No")


def base_doc(title: str, subtitle: str) -> Document:
    doc = Document()
    style = doc.styles["Normal"]
    style.font.name = "Calibri"
    style.font.size = Pt(11)
    t = doc.add_paragraph()
    t.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = t.add_run("ConTabilizalo.com")
    r.bold = True
    r.font.size = Pt(14)
    r.font.color.rgb = RGBColor(0x03, 0x69, 0xA1)
    h = doc.add_paragraph()
    h.alignment = WD_ALIGN_PARAGRAPH.CENTER
    hr = h.add_run(title)
    hr.bold = True
    hr.font.size = Pt(16)
    hr.font.color.rgb = RGBColor(0x0F, 0x27, 0x44)
    s = doc.add_paragraph(subtitle)
    s.runs[0].italic = True
    s.runs[0].font.size = Pt(10)
    note = doc.add_paragraph(
        "Plantilla Word editable Contabilizalo (borrador). Úsala para preparar los datos "
        "y luego pásalos al PDF oficial de tu cámara, o imprímela si tu cámara lo acepta. "
        f"Revisa siempre la versión vigente ({YEAR})."
    )
    note.runs[0].font.size = Pt(9)
    note.runs[0].font.color.rgb = RGBColor(0x92, 0x40, 0x0E)
    return doc


def build_establecimiento_word(path: Path) -> None:
    doc = base_doc(
        "Borrador editable — Anexo 1 RUES (establecimiento / sucursal / agencia)",
        "Complemento del formulario RUES para matrícula o renovación de establecimiento de comercio",
    )
    add_heading(doc, "1. Tipo de trámite", 2)
    doc.add_paragraph("☐ Establecimiento de comercio    ☐ Sucursal    ☐ Agencia")
    doc.add_paragraph("☐ Matrícula / inscripción    ☐ Renovación")
    add_field_row(doc, "No. matrícula (si renovación)")
    add_field_row(doc, "Año que renueva")

    add_heading(doc, "2. Identificación del establecimiento", 2)
    add_field_row(doc, "Nombre del establecimiento")
    add_field_row(doc, "Dirección comercial")
    add_field_row(doc, "Código postal")
    add_field_row(doc, "Barrio")
    add_field_row(doc, "Municipio / código DANE")
    add_field_row(doc, "Departamento")
    add_field_row(doc, "Teléfonos")
    add_field_row(doc, "Correo electrónico")
    add_field_row(doc, "Tipo de ubicación (local, oficina, fábrica, vivienda…)")

    add_heading(doc, "3. Notificación judicial (si aplica)", 2)
    add_field_row(doc, "Dirección de notificación")
    add_field_row(doc, "Municipio / departamento")

    add_heading(doc, "4. Empleo y activos", 2)
    add_field_row(doc, "Número de trabajadores")
    add_field_row(doc, "Activos vinculados al establecimiento ($)")

    add_heading(doc, "5. Actividad económica (CIIU)", 2)
    add_field_row(doc, "CIIU principal + descripción")
    add_field_row(doc, "CIIU secundaria 1")
    add_field_row(doc, "CIIU secundaria 2")
    add_field_row(doc, "CIIU secundaria 3")

    add_heading(doc, "6. Propietario y local", 2)
    doc.add_paragraph("Propietario: ☐ Único    ☐ Sociedad de hecho    ☐ Copropietario")
    doc.add_paragraph("Local: ☐ Propio    ☐ Ajeno")
    add_field_row(doc, "Nombre del propietario")
    add_field_row(doc, "Tipo y número de identificación")
    add_field_row(doc, "Matrícula mercantil / cámara")

    add_heading(doc, "7. Firma", 2)
    add_field_row(doc, "Nombre")
    add_field_row(doc, "Identificación")
    doc.add_paragraph("Firma: _______________________________")
    doc.add_paragraph(
        "Aviso: confirma en tu cámara si aceptan este borrador o solo el PDF oficial con logo."
    )
    doc.save(path)
    print("word", path.name)


def build_rues_word(path: Path) -> None:
    doc = base_doc(
        "Borrador editable — Formulario RUES",
        "Contenido alineado al RUES unificado (matrícula / renovación / traslado / ajuste)",
    )
    add_heading(doc, "1. Tipo de trámite", 2)
    doc.add_paragraph(
        "☐ Matrícula / inscripción    ☐ Renovación    ☐ Traslado de domicilio    ☐ Ajuste información financiera"
    )
    add_field_row(doc, "No. matrícula / inscripción")
    add_field_row(doc, "Año que renueva")
    add_field_row(doc, "Tipo general de organización (código)")
    add_field_row(doc, "Tipo específico de organización (código)")
    add_yes_no(doc, "Condición sociedad BIC")

    add_heading(doc, "2. Identificación", 2)
    doc.add_paragraph("☐ Persona jurídica    ☐ Persona natural")
    add_field_row(doc, "Razón social / Nombres y apellidos")
    add_field_row(doc, "Sigla")
    add_field_row(doc, "NIT / No. identificación")
    add_field_row(doc, "DV")
    add_field_row(doc, "Tipo documento (CC / CE / TI / Pasaporte)")
    add_field_row(doc, "Fecha y lugar de expedición")
    add_field_row(doc, "Género (si aplica)")

    add_heading(doc, "3. Ubicación y datos generales", 2)
    add_field_row(doc, "Dirección domicilio principal")
    add_field_row(doc, "Municipio / Departamento")
    add_field_row(doc, "Barrio / localidad / vereda")
    add_field_row(doc, "Código postal")
    add_field_row(doc, "Teléfono 1 / Teléfono 2")
    add_field_row(doc, "Correo electrónico (igual al RUT casilla 44)")
    add_field_row(doc, "Dirección notificación judicial")
    add_field_row(doc, "Correo notificación")

    add_heading(doc, "4. Actividad económica", 2)
    add_field_row(doc, "CIIU actividad principal")
    add_field_row(doc, "CIIU secundarias")
    add_field_row(doc, "Código SHD (solo Bogotá, si aplica)")
    add_field_row(doc, "Descripción breve de la actividad")
    add_field_row(doc, "Fecha de inicio de actividades")

    add_heading(doc, "5. Información financiera (resumen)", 2)
    add_field_row(doc, "Activo total")
    add_field_row(doc, "Pasivo total")
    add_field_row(doc, "Patrimonio neto")
    add_field_row(doc, "Ingresos / ventas del periodo (si aplica)")

    add_heading(doc, "6. Firma", 2)
    add_field_row(doc, "Nombre de quien firma")
    add_field_row(doc, "Identificación")
    add_field_row(doc, "Ciudad y fecha")
    doc.add_paragraph("Firma: _______________________________")
    path.parent.mkdir(parents=True, exist_ok=True)
    doc.save(path)
    print("word", path.name)


def build_otras_word(path: Path, city: str, extra_lines: list[str]) -> None:
    doc = base_doc(
        f"Borrador editable — Anexo otras entidades ({city})",
        "Complemento del RUES para DIAN / ICA-RIT u otras entidades según tu cámara",
    )
    add_heading(doc, "Datos básicos", 2)
    doc.add_paragraph("☐ Inscripción RUT primera vez    ☐ Actualización RUT")
    add_field_row(doc, "Nombre / razón social")
    add_field_row(doc, "NIT (solo si actualización)")
    add_field_row(doc, "DV")
    add_field_row(doc, "Nombre del establecimiento")
    add_field_row(doc, "Actividad principal CIIU")
    add_field_row(doc, "Fecha de inicio de actividades")

    add_heading(doc, "Datos del contador (si aplica)", 2)
    add_field_row(doc, "Tipo y número de documento")
    add_field_row(doc, "Tarjeta profesional")
    add_field_row(doc, "Apellidos y nombres")
    add_field_row(doc, "NIT / razón social de la firma")

    add_heading(doc, f"Campos propios — {city}", 2)
    for line in extra_lines:
        if line.startswith("YN:"):
            add_yes_no(doc, line[3:].strip())
        else:
            add_field_row(doc, line)

    add_heading(doc, "Firma", 2)
    add_field_row(doc, "Nombre")
    add_field_row(doc, "Identificación")
    doc.add_paragraph("Firma: _______________________________")
    doc.add_paragraph(
        "Aviso: traslada estos datos al PDF oficial de tu cámara antes de radicar."
    )
    doc.save(path)
    print("word", path.name)


def patch_catalog() -> None:
    text = CATALOG.read_text(encoding="utf-8")

    rues_block = """  {
    id: 'formulario-rues',
    postSlug: 'formulario-rues-editable-pdf',
    articleTitle: 'Formulario RUES editable PDF (paso a paso) 2026',
    fileUrl: '/media/uploads/files/1/MGQsytSDYg2wFIhmBf3INa8ei2yiROhVXkECOvRbQxI67loRC80M6ZGAq1fr.pdf',
    label: 'Formulario RUES editable',
    linkTitle: 'Descargar formulario RUES editable PDF gratis',
    search: 'formulario rues editable pdf registro mercantil confecamaras matricula word',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'formulario-rues-word',
        version: '2.2',
        label: 'Word editable Contabilizalo (borrador)',
        description:
          'Plantilla Word para llenar en el PC (sin logo de cámara). Prepara los datos y pásalos al PDF oficial de tu cámara.',
        fileUrl: '/downloads/ConTabilizalo_FORMULARIO_RUES_BORRADOR_V2.docx',
        fileType: 'word',
        recommended: true,
        badge: 'Editable',
        linkTitle: 'Descargar formulario RUES editable Word borrador',
      },
      {
        id: 'formulario-rues-medellin',
        version: '2.1',
        label: 'PDF Medellín (rellenable)',
        description:
          'PDF oficial con campos AcroForm. Lleva logo de la Cámara de Medellín; el contenido es el RUES unificado.',
        fileUrl: '/downloads/ConTabilizalo_FORMULARIO_RUES_MEDELLIN_RELLENABLE_V2.pdf',
        fileType: 'pdf',
        badge: 'PDF rellenable',
        linkTitle: 'Descargar formulario RUES editable Medellín PDF',
      },
      {
        id: 'formulario-rues-soacha',
        version: '2.0',
        label: 'PDF Soacha 2025 (imprimible)',
        description:
          'PDF oficial vigente abr. 2025 (logo Cámara de Soacha). No trae campos para editar en el PC: ábrelo para imprimir o usa el Word / PDF Medellín.',
        fileUrl: '/downloads/ConTabilizalo_FORMULARIO_RUES_V2.pdf',
        fileType: 'pdf',
        linkTitle: 'Descargar formulario RUES PDF Soacha 2025',
      },
      {
        id: 'formulario-rues-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'PDF histórico Contabilizalo.',
        fileUrl: '/media/uploads/files/1/MGQsytSDYg2wFIhmBf3INa8ei2yiROhVXkECOvRbQxI67loRC80M6ZGAq1fr.pdf',
        fileType: 'pdf',
        linkTitle: 'Descargar formulario RUES editable PDF gratis versión 1.0',
      },
    ],
  },
"""

    otras_block = """  {
    id: 'anexo-otras-entidades',
    postSlug: 'anexo-otras-entidades-rues-editable',
    articleTitle: 'Anexo otras entidades RUES editable por ciudad',
    fileUrl: '/media/uploads/files/1/2QjcseLPKsI26AkIogjQ4rx18W4EGww84MPsUVNIWWOSoBNOj3dUsKoSVqbW.pdf',
    label: 'Anexo otras entidades RUES editable (por ciudad)',
    linkTitle: 'Descargar anexo otras entidades RUES editable Bogotá Medellín Cali',
    search:
      'anexo otras entidades rues bogota medellin cali bucaramanga camara de comercio rut ica editable word',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'anexo-otras-entidades-bogota-word',
        version: '2.5',
        label: 'Bogotá — Word editable',
        description:
          'Borrador Word Contabilizalo para jurisdicción CCB (RIT / otras entidades). Editable en el PC.',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_OTRAS_ENTIDADES_BOGOTA_V2.docx',
        fileType: 'word',
        recommended: true,
        badge: 'Bogotá',
        linkTitle: 'Descargar anexo otras entidades Bogotá Word editable',
      },
      {
        id: 'anexo-otras-entidades-medellin',
        version: '2.4',
        label: 'Medellín — PDF rellenable',
        description:
          'PDF oficial CC Medellín con campos para llenar en el computador (lleva logo Medellín).',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_OTRAS_ENTIDADES_MEDELLIN_V2.pdf',
        fileType: 'pdf',
        badge: 'PDF rellenable',
        linkTitle: 'Descargar anexo otras entidades Medellín PDF',
      },
      {
        id: 'anexo-otras-entidades-cali-word',
        version: '2.3',
        label: 'Cali — Word editable',
        description: 'Borrador Word Contabilizalo para Cámara de Comercio de Cali.',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_OTRAS_ENTIDADES_CALI_V2.docx',
        fileType: 'word',
        linkTitle: 'Descargar anexo otras entidades Cali Word editable',
      },
      {
        id: 'anexo-otras-entidades-bucaramanga-word',
        version: '2.2',
        label: 'Bucaramanga — Word editable',
        description: 'Borrador Word Contabilizalo para Cámara de Comercio de Bucaramanga.',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_OTRAS_ENTIDADES_BUCARAMANGA_V2.docx',
        fileType: 'word',
        linkTitle: 'Descargar anexo otras entidades Bucaramanga Word editable',
      },
      {
        id: 'anexo-otras-entidades-otras-word',
        version: '2.1',
        label: 'Otras cámaras — Word editable',
        description: 'Borrador Word genérico si tu ciudad no está en la lista.',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_OTRAS_ENTIDADES_OTRAS_CAMARAS_V2.docx',
        fileType: 'word',
        linkTitle: 'Descargar anexo otras entidades otras cámaras Word',
      },
      {
        id: 'anexo-otras-entidades-bogota-pdf',
        version: '2.0',
        label: 'Bogotá — PDF oficial (imprimible)',
        description: 'PDF CAE/adicional CCB. Sin campos AcroForm: úsalo para imprimir o junto al Word.',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_OTRAS_ENTIDADES_BOGOTA_V2.pdf',
        fileType: 'pdf',
        linkTitle: 'Descargar anexo otras entidades Bogotá PDF',
      },
      {
        id: 'anexo-otras-entidades-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'PDF histórico Contabilizalo.',
        fileUrl: '/media/uploads/files/1/2QjcseLPKsI26AkIogjQ4rx18W4EGww84MPsUVNIWWOSoBNOj3dUsKoSVqbW.pdf',
        fileType: 'pdf',
        linkTitle: 'Descargar anexo otras entidades RUES versión 1.0',
      },
    ],
  },
"""

    text = re.sub(
        r"  \{\n    id: 'formulario-rues',[\s\S]*?\n  \},\n",
        rues_block,
        text,
        count=1,
    )
    text = re.sub(
        r"  \{\n    id: 'anexo-otras-entidades',[\s\S]*?\n  \},\n",
        otras_block,
        text,
        count=1,
    )
    CATALOG.write_text(text, encoding="utf-8")
    print("catalog patched")


def patch_articles() -> None:
    posts = json.loads(POSTS.read_text(encoding="utf-8"))
    tips = {
        "formulario-rues-editable-pdf": (
            "<p><strong>Cómo editarlo:</strong> descarga el <strong>Word editable</strong> (recomendado) "
            "o el <strong>PDF Medellín rellenable</strong>. El PDF de Soacha 2025 es oficial pero "
            "<em>solo imprimible</em> (sin campos en el PC).</p>"
        ),
        "anexo-otras-entidades-rues-editable": (
            "<p><strong>Cómo editarlo:</strong> por ciudad priorizamos <strong>Word editable</strong> "
            "(Bogotá, Cali, Bucaramanga, otras) o el <strong>PDF rellenable de Medellín</strong>. "
            "Varios PDF oficiales de cámara no traen campos AcroForm.</p>"
        ),
    }
    for p in posts:
        slug = (p.get("slug") or {}).get("current")
        if slug not in tips:
            continue
        body = p.get("bodyHtml") or ""
        if "Cómo editarlo:" not in body:
            body = re.sub(r"(</p>\s*)", r"\1" + tips[slug], body, count=1)
            p["bodyHtml"] = body
            p["_updatedAt"] = NOW
            print("article tip", slug)
    POSTS.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")


def main() -> None:
    for name in [
        "ConTabilizalo_FORMULARIO_RUES_MEDELLIN_RELLENABLE_V2.pdf",
        "ConTabilizalo_ANEXO_OTRAS_ENTIDADES_MEDELLIN_V2.pdf",
        "ConTabilizalo_ANEXO_OTRAS_ENTIDADES_V2.pdf",
        "ConTabilizalo_ANEXO_RUES_ESTABLECIMIENTO_V2.pdf",
    ]:
        p = OUT / name
        if p.exists():
            enable_need_appearances(p)

    build_rues_word(OUT / "ConTabilizalo_FORMULARIO_RUES_BORRADOR_V2.docx")
    build_establecimiento_word(OUT / "ConTabilizalo_ANEXO_RUES_ESTABLECIMIENTO_BORRADOR_V2.docx")
    build_otras_word(
        OUT / "ConTabilizalo_ANEXO_OTRAS_ENTIDADES_BOGOTA_V2.docx",
        "Bogotá (CCB)",
        [
            "YN:Autoriza inscripción ICA / RIT Bogotá",
            "YN:Tiene avisos y tableros",
            "Promedio mensual de ingresos (base gravable)",
            "Número de formulario DIAN (Pre-RUT)",
            "Dirección para notificación en Bogotá",
            "Localidad / UPZ",
        ],
    )
    build_otras_word(
        OUT / "ConTabilizalo_ANEXO_OTRAS_ENTIDADES_CALI_V2.docx",
        "Cali",
        [
            "Ciudad domicilio (Cali / Yumbo / otra)",
            "Número predial / código único predial",
            "Área del local (m²)",
            "YN:Predio esquinero",
            "YN:Usa antejardín",
            "Actividad principal + tarifa ICA",
            "Actividades secundarias + tarifas",
            "YN:Produce residuos / vertimientos / ruido",
            "YN:Manipula alimentos o bebidas",
        ],
    )
    build_otras_word(
        OUT / "ConTabilizalo_ANEXO_OTRAS_ENTIDADES_BUCARAMANGA_V2.docx",
        "Bucaramanga",
        [
            "No. predio",
            "Dirección del establecimiento / piso",
            "Barrio / comuna",
            "Clase de actividad (industrial / comercial / servicios…)",
            "Área m² / capital invertido",
            "Horario de atención",
            "YN:Material CRETIP",
            "YN:Local abierto al público",
        ],
    )
    build_otras_word(
        OUT / "ConTabilizalo_ANEXO_OTRAS_ENTIDADES_OTRAS_CAMARAS_V2.docx",
        "Otras cámaras",
        [
            "Cámara de comercio / ciudad",
            "Dirección comercial",
            "Municipio / departamento",
            "Datos ICA / predial (si tu cámara los pide)",
            "Observaciones para otras entidades",
        ],
    )

    # Establecimiento: ensure label clarifies editable
    text = CATALOG.read_text(encoding="utf-8")
    text = text.replace(
        "label: 'Anexo 1 (PDF Medellín, rellenable)',",
        "label: 'Anexo 1 PDF rellenable (logo Medellín)',",
        1,
    )
    CATALOG.write_text(text, encoding="utf-8")

    patch_catalog()
    patch_articles()
    print("done")


if __name__ == "__main__":
    main()
