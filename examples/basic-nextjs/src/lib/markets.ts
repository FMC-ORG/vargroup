/** Explicit public routing policy for the markets and the employee demo. */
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
  {
    site: 'intranet',
    hostname: 'vargroup-intranet.vercel.app',
    defaultLocale: 'it-IT',
    locales: ['it-IT', 'en'],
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

/** Public path, without internal site segments or a prefix for the market default. */
export function getMarketPath(site: string, locale: string, path: string[] = []) {
  const market = getMarket(site);
  if (!market || !isSupportedSiteLocale(site, locale)) return undefined;
  const segments = [...(locale === market.defaultLocale ? [] : [locale]), ...path.filter(Boolean)];
  return `/${segments.map(encodeURIComponent).join('/')}`;
}

/** Do not infer translated routes or hreflang targets: those need published equivalents. */
export function getMarketCanonical(site: string, locale: string, path: string[] = []) {
  const market = getMarket(site);
  const pathname = getMarketPath(site, locale, path);
  return market && pathname ? `https://${market.hostname}${pathname}` : undefined;
}
