import type { Page } from '@sitecore-content-sdk/nextjs';
import type { SitecoreClient } from '@sitecore-content-sdk/nextjs/client';
import { getMarket, getMarketPath, isSupportedSiteLocale } from './markets';
import { getLocalizedPagePath } from './localized-page-path';

export type PageLanguageNavigation = {
  locale: string;
  disabled: boolean;
  options: Array<{ locale: string; href: string | null }>;
};

/** Resolve verified language equivalents by item ID, allowing different translated slugs. */
export async function getPageLanguages(
  page: Page,
  path: string[],
  client: Pick<SitecoreClient, 'getPage' | 'getData'>,
): Promise<PageLanguageNavigation | null> {
  const market = getMarket(page.siteName || '');
  const routeId = page.layout.sitecore.route?.itemId;
  if (!market || !routeId || !isSupportedSiteLocale(market.site, page.locale)) return null;

  const disabled = !!(page.mode.isEditing || page.mode.isPreview || page.mode.isDesignLibrary);
  const options = await Promise.all(
    market.locales.map(async (locale) => {
      if (disabled) return { locale, href: null };
      const resolved = await getLocalizedPagePath(page, locale, path, client);
      // The current request is already rendered. Never guess an alternate URL.
      const target = resolved ?? (locale === page.locale ? path : null);
      return {
        locale,
        href: target ? getMarketPath(market.site, locale, target)! : null,
      };
    }),
  );
  return { locale: page.locale, disabled, options };
}
