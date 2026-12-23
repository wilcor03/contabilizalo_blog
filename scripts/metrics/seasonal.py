"""Calendario normativo Colombia → ventanas de contenido / AdSense."""

from __future__ import annotations

# (mes, etiqueta, acciones tipicas)
SEASONAL_WINDOWS: list[tuple[int, str, list[str]]] = [
    (
        1,
        "SMMLV / aportes",
        [
            "Actualizar salario mínimo + aportes (landing + checklist año)",
            "Refrescar calculadoras que usen SMMLV",
            "CTA descargas nómina / aportes",
        ],
    ),
    (
        2,
        "Ajustes DIAN / UVT consolidada",
        [
            "Confirmar UVT vigente en hub y tools",
            "FAQ de topes renta si hubo cambio",
        ],
    ),
    (
        3,
        "Renta PN — preparación / topes",
        [
            "Empujar /herramientas/topes-renta-uvt + artículo topes",
            "Oleada GSC consultas 'quien declara' / topes",
        ],
    ),
    (
        4,
        "Renta PN — plazos",
        [
            "Calendario vencimientos + NIT highlight",
            "In-article en landings de renta",
        ],
    ),
    (
        5,
        "IVA / formulario 300",
        [
            "Reforzar form 300 (title/lead/FAQ) si GSC lo pide",
            "No esperar pico $ histórico (mayo fue flojo en muestra)",
        ],
    ),
    (
        8,
        "Segundo semestre / planeación",
        [
            "Hub herramientas + formatos Excel evergreen",
            "Oleada CTR bajo mid-year",
        ],
    ),
    (
        10,
        "IPC / base UVT año+1",
        [
            "Proyectar UVT año+1 en /valor-uvt-colombia",
            "Preparar convertidor y sanción mínima",
        ],
    ),
    (
        11,
        "Proyecto UVT año+1",
        [
            "Publicar/actualizar UVT proyectada + tools",
            "YouTube/redes → hub UVT",
        ],
    ),
    (
        12,
        "Resolución UVT + calendario tributario",
        [
            "Fijar UVT oficial cuando salga resolución",
            "Checklist cambio de año + formatos con año dinámico",
        ],
    ),
]


def windows_for_month(month: int) -> tuple[str, list[str]] | None:
    for m, label, actions in SEASONAL_WINDOWS:
        if m == month:
            return label, actions
    return None


def upcoming(from_month: int, count: int = 3) -> list[tuple[int, str, list[str]]]:
    """Próximas ventanas estacionales (incluye el mes actual si aplica)."""
    out: list[tuple[int, str, list[str]]] = []
    for offset in range(12):
        m = ((from_month - 1 + offset) % 12) + 1
        for sm, label, actions in SEASONAL_WINDOWS:
            if sm == m:
                out.append((sm, label, actions))
                break
        if len(out) >= count:
            break
    return out
