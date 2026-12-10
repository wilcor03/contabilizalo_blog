# -*- coding: utf-8 -*-
"""
Tests unitarios puros (sin Excel) de la matemática de costo
alineada a ModCosto / hoja METODOS_COSTO de ADMIX.
"""
from __future__ import annotations

import sys


def costo_promedio_unitario(movimientos: list[tuple[float, float]]) -> float:
    """movimientos: lista de (cantidad_con_signo, costo_total_con_signo)."""
    cant = sum(c for c, _ in movimientos)
    costo = sum(v for _, v in movimientos)
    if cant == 0:
        return 0.0
    return costo / cant


def cmv_promedio(compras: list[tuple[float, float]], venta_ud: float) -> tuple[float, float, float]:
    """compras: (ud, vu). Retorna (vu_promedio, cmv, inventario_valor)."""
    movs = [(u, u * vu) for u, vu in compras]
    vu = costo_promedio_unitario(movs)
    cmv = venta_ud * vu
    cant = sum(u for u, _ in compras) - venta_ud
    inv = cant * vu
    return vu, cmv, inv


def cmv_peps(compras: list[tuple[float, float]], venta_ud: float) -> tuple[float, float]:
    """Capas FIFO. Retorna (cmv, inventario_valor)."""
    capas = [[u, vu] for u, vu in compras]
    restante = venta_ud
    cmv = 0.0
    for capa in capas:
        if restante <= 0:
            break
        take = min(capa[0], restante)
        cmv += take * capa[1]
        capa[0] -= take
        restante -= take
    if restante > 0:
        raise ValueError("stock insuficiente PEPS")
    inv = sum(u * vu for u, vu in capas)
    return cmv, inv


def main() -> int:
    failures = 0

    def check(name: str, cond: bool, detail: str = "") -> None:
        nonlocal failures
        if cond:
            print(f"  OK  {name}")
        else:
            failures += 1
            print(f"  FAIL {name} {detail}")

    print("test_admix_costing_pure")

    # Fixture histórico (10@1000 + 10@1400, venta 10)
    compras = [(10.0, 1000.0), (10.0, 1400.0)]
    vu, cmv, inv = cmv_promedio(compras, 10.0)
    check("promedio VU", abs(vu - 1200.0) < 1e-9, f"got {vu}")
    check("promedio CMV", abs(cmv - 12000.0) < 1e-9, f"got {cmv}")
    check("promedio inventario", abs(inv - 12000.0) < 1e-9, f"got {inv}")

    cmv_p, inv_p = cmv_peps(compras, 10.0)
    check("PEPS CMV", abs(cmv_p - 10000.0) < 1e-9, f"got {cmv_p}")
    check("PEPS inventario", abs(inv_p - 14000.0) < 1e-9, f"got {inv_p}")
    check("PEPS != promedio CMV", abs(cmv_p - cmv) > 1e-9)

    # Ejemplo hoja METODOS_COSTO v2.1.x (10@1000 + 10@1200, salida 8)
    compras2 = [(10.0, 1000.0), (10.0, 1200.0)]
    vu2, cmv2, inv2 = cmv_promedio(compras2, 8.0)
    check("METODOS promedio VU", abs(vu2 - 1100.0) < 1e-9, f"got {vu2}")
    check("METODOS promedio CMV 8ud", abs(cmv2 - 8800.0) < 1e-9, f"got {cmv2}")
    check("METODOS promedio inv", abs(inv2 - 13200.0) < 1e-9, f"got {inv2}")
    cmv_p2, inv_p2 = cmv_peps(compras2, 8.0)
    check("METODOS PEPS CMV 8ud", abs(cmv_p2 - 8000.0) < 1e-9, f"got {cmv_p2}")
    check("METODOS PEPS inv", abs(inv_p2 - 14000.0) < 1e-9, f"got {inv_p2}")

    # Devolución conceptual
    movs = [(10.0, 10000.0), (10.0, 14000.0), (-5.0, -5000.0)]
    vu3 = costo_promedio_unitario(movs)
    check("tras devolución cant", sum(c for c, _ in movs) == 15.0)
    check("tras devolución VU", abs(vu3 - (19000.0 / 15.0)) < 1e-9, f"got {vu3}")

    # División por cero / stock vacío
    check("VU stock 0", costo_promedio_unitario([]) == 0.0)
    check(
        "VU cant neta 0",
        costo_promedio_unitario([(10.0, 1000.0), (-10.0, -1000.0)]) == 0.0,
    )

    if failures:
        print(f"FAILED {failures}")
        return 1
    print("ALL PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
