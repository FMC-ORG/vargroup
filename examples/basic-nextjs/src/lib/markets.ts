/** Public routing policy for the two markets served by this rendering host. */
export const markets = [
  {
    site: 'main-website',
    hostname: 'vargroup.vercel.app',
    defaultLocale: 'it-IT',
    locales: ['it-IT', 'en'],
  },
  {
    site: 'vargroup-spain',
    hostname: 'vargroup-es.vercel.app',
    defaultLocale: 'es-ES',
    locales: ['es-ES', 'en'],
  },
] as const;

export const supportedLocales = ['en', 'it-IT', 'es-ES'] as const;

export function getMarket(site: string) {
  return markets.find((market) => market.site === site);
}

export function isSupportedSiteLocale(site: string, locale: string): boolean {
  const market = getMarket(site);
  return !!market && (market.locales as readonly string[]).includes(locale);
}

/** Do not infer translated routes or hreflang targets: those need published equivalents. */
export function getMarketCanonical(site: string, locale: string, path: string[] = []) {
  const market = getMarket(site);
  if (!market || !isSupportedSiteLocale(site, locale)) return undefined;
  const segments = [...(locale === market.defaultLocale ? [] : [locale]), ...path.filter(Boolean)];
  return `https://${market.hostname}/${segments.map(encodeURIComponent).join('/')}`;
}
