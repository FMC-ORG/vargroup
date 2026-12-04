import type { SitecoreClient } from '@sitecore-content-sdk/nextjs/client';
import { markets } from './markets';

/** Query each site's supported languages, not every site × every language. */
export async function getMarketStaticParams(
  client: Pick<SitecoreClient, 'getAppRouterStaticParams'>,
  sites: ReadonlyArray<{ name: string }>,
) {
  const discovered = new Set(sites.map((site) => site.name));
  for (const market of markets) {
    if (market.site !== 'intranet' && !discovered.has(market.site)) {
      throw new Error(
        `Required site "${market.site}" is missing from SDK site discovery. Publish its site settings and regenerate sites before building.`,
      );
    }
  }

  const results = await Promise.all(
    markets.map((market) => {
      // The demo Home resolves by site name before the published site tree is available.
      // Generate only its two known root routes; never invent untranslated child paths.
      if (market.site === 'intranet' && !discovered.has(market.site)) {
        return market.locales.map((locale) => ({ site: market.site, locale, path: [] }));
      }
      return client.getAppRouterStaticParams([market.site], [...market.locales]);
    }),
  );
  return results.flat();
}
