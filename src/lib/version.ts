export const APP_VERSION = '1.5.0';

/**
 * Normalize quotation typography for display only (never mutate verbatimQuote source strings).
 * - Replaces straight inner double-quotes "..." with single curly quotes ‘…’
 * - Trims whitespace just inside parentheses like ( 1558 ) -> (1558)
 */
export function formatHistoricalQuote(raw: string): string {
  if (!raw) return '';
  let out = raw.replace(/\(\s+/g, '(').replace(/\s+\)/g, ')');
  out = out.replace(/"([^"]+)"/g, '‘$1’');
  out = out.replace(/\u201c([^\u201d]+)\u201d/g, '‘$1’');
  out = out.replace(/\.\s*\./g, (m) => (m.length >= 3 ? m : '.'));
  return out.trim();
}

export function toResponsiveArtwork768(artworkSrc: string): string {
  return artworkSrc
    .replace('/images/eras/', '/images/eras-768/')
    .replace(/\.png$/i, '.webp');
}

export function toEntityThumbSrc(avatarSrc: string): string {
  return avatarSrc.replace('/images/avatars/', '/images/avatars-thumb/');
}
