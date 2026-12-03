import type { Page } from '@sitecore-content-sdk/nextjs';
import type { SitecoreClient } from '@sitecore-content-sdk/nextjs/client';
import { getMarket, getMarketPath, isSupportedSiteLocale } from './markets';

export type PageLanguageNavigation = {
  locale: string;
  disabled: boolean;
  options: Array<{ locale: string; href: string | null }>;
};

const identity = (id?: string) => id?.replace(/[{}]/g, '').toLowerCase();

/** Verify the same page item and actual content language, not just a successful request. */
export async function getPageLanguages(
  page: Page,
  path: string[],
  client: Pick<SitecoreClient, 'getPage'>,
): Promise<PageLanguageNavigation | null> {
  const market = getMarket(page.siteName || '');
  const routeId = identity(page.layout.sitecore.route?.itemId);
  if (!market || !routeId || !isSupportedSiteLocale(market.site, page.locale)) return null;

  const disabled = !!(page.mode.isEditing || page.mode.isPreview || page.mode.isDesignLibrary);
  const options = await Promise.all(
    market.locales.map(async (locale) => {
      const href = getMarketPath(market.site, locale, path)!;
      if (disabled) return { locale, href: null };
      if (locale === page.locale) return { locale, href };

      try {
        const alternate = await client.getPage(path, { site: market.site, locale });
        const route = alternate?.layout.sitecore.route;
        const actualLanguage = route?.itemLanguage || alternate?.layout.sitecore.context.language;
        const available =
          !!route &&
          identity(route.itemId) === routeId &&
          actualLanguage === locale &&
          alternate?.siteName === market.site;
        return { locale, href: available ? href : null };
      } catch {
        // A lookup outage must not fail the page or advertise an unverified link.
        return { locale, href: null };
      }
    }),
  );
  return { locale: page.locale, disabled, options };
}
