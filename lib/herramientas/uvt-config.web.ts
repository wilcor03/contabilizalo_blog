/**
 * Config UVT para la web (cifras curadas en laborIndicators).
 * En móvil: duplicar este archivo o cargar remote config con la misma forma `UvtConfig`.
 */

import {
  UVT_2026,
  UVT_2027_PROYECTADA,
  formatPesos,
} from '@/lib/laborIndicators';
import type { UvtConfig } from '@/lib/herramientas/uvt';

export const WEB_UVT_CONFIG: UvtConfig = {
  defaultKey: '2026',
  years: [
    {
      key: '2026',
      label: 'UVT 2026',
      value: UVT_2026,
      status: 'vigente',
      note: 'Res. DIAN 000238 de 2025',
    },
    {
      key: '2027',
      label: 'UVT 2027 (proy.)',
      value: UVT_2027_PROYECTADA,
      status: 'proyectada',
      note: 'Proyección — no definitiva',
    },
  ],
};

export { formatPesos, UVT_2026 };
