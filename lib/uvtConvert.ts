/** @deprecated Usar `@/lib/herramientas/uvt` + `uvt-config.web`. */
export {
  getUvtValue,
  uvtToCop,
  copToUvt,
  parseUvtAmount as parseNumber,
  defaultUvtShortcuts as uvtShortcuts,
  type UvtYearKey,
  type UvtYearOption,
  type UvtShortcut,
  type UvtMode,
} from '@/lib/herramientas/uvt';
export { WEB_UVT_CONFIG as UVT_YEAR_OPTIONS_CONFIG, formatPesos, UVT_2026 } from '@/lib/herramientas/uvt-config.web';
export { WEB_UVT_CONFIG } from '@/lib/herramientas/uvt-config.web';

import { WEB_UVT_CONFIG } from '@/lib/herramientas/uvt-config.web';

/** Compat: lista de años como antes. */
export const UVT_YEAR_OPTIONS = WEB_UVT_CONFIG.years;
