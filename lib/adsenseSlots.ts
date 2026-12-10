/**
 * Slots numéricos de AdSense (consola → Anuncios → Por unidad de anuncio).
 * Si el valor no parece un slot válido, no se renderiza el anuncio (evita errores en consola).
 */
export function isValidAdsenseSlot(slot: string | undefined | null): slot is string {
  if (!slot) return false;
  const s = slot.trim();
  return /^\d{6,15}$/.test(s);
}

export function slotOrUndefined(
  envValue: string | undefined
): string | undefined {
  const v = envValue?.trim();
  return isValidAdsenseSlot(v) ? v : undefined;
}

/** Slots leídos en build/runtime desde env (prefijo NEXT_PUBLIC_). */
export const adsenseSlots = {
  homeFeatured: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_FEATURED),
  homeTop: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_TOP),
  homeMid: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_MID),
  categoryTop: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY_TOP),
  categoryEnd: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY_END),
  articleTop: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_TOP),
  articleInContent: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_IN_CONTENT),
  articleInContent2: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_IN_CONTENT_2),
  articleBottom: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_BOTTOM),
  articleEnd: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_END),
  sidebar: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR),
  downloadsTop: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_DOWNLOADS_TOP),
  downloadsMid: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_DOWNLOADS_MID),
  downloadsGate: () => slotOrUndefined(process.env.NEXT_PUBLIC_ADSENSE_SLOT_DOWNLOADS_GATE),
} as const;
