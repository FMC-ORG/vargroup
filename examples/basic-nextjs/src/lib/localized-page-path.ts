import type { Page } from '@sitecore-content-sdk/nextjs';
import type { SitecoreClient } from '@sitecore-content-sdk/nextjs/client';
import { getMarket, isSupportedSiteLocale, markets, supportedLocales } from './markets';

type UrlClient = Pick<SitecoreClient, 'getData' | 'getPage'>;

type ItemUrlResult = {
  item?: {
    id?: string;
    language?: { name?: string };
    url?: { path?: string; siteName?: string };
  } | null;
};

const query = `
  query LocalizedPageUrl($id: String!, $language: String!) {
    item(path: $id, language: $language) {
      id
      language { name }
      url { path siteName }
    }
  }
`;

// Layout Service uses dashed GUIDs; Edge Item.id uses compact GUIDs.
const identity = (id?: string) => id?.replace(/[{}-]/g, '').toLowerCase();

/** Interpret Edge's URL path, never an item path, title, external URL or guessed slug. */
function routePath(value: string | undefined, locale: string): string[] | null {
  if (!value?.startsWith('/') || value.includes('//')) return null;
  try {
    const parts = value.split('/').filter(Boolean).map(decodeURIComponent);
    if (parts.some((part) => /[\\/?#"\x00-\x1f\x7f]/.test(part) || part === '.' || part === '..')) {
      return null;
    }
    const prefix = supportedLocales.find((item) => item.toLowerCase() === parts[0]?.toLowerCase());
    if (prefix) {
      if (prefix !== locale) return null;
      parts.shift();
    }
    const first = parts[0]?.toLowerCase();
    if (
      first === 'sitecore' ||
      first?.startsWith('_site_') ||
      markets.some((market) => market.site === first)
    ) {
      return null;
    }
    return parts;
  } catch {
    return null; // Malformed percent encoding is not a routable translation.
  }
}

function matchesPage(page: Page | null, id: string, site: string, locale: string) {
  const route = page?.layout.sitecore.route;
  return (
    !!route &&
    identity(route.itemId) === identity(id) &&
    page?.siteName === site &&
    (route.itemLanguage || page?.layout.sitecore.context.language) === locale
  );
}

/**
 * Resolve a language equivalent by identity, then verify its public route.
 * Before CMS activation this returns existing item-name URLs unchanged.
 * Missing translations, stale route indexes and lookup outages fail closed.
 */
export async function getLocalizedPagePath(
  page: Page,
  locale: string,
  currentPath: string[],
  client: UrlClient,
): Promise<string[] | null> {
  const site = page.siteName || '';
  const id = page.layout.sitecore.route?.itemId;
  if (
    !id ||
    !getMarket(site) ||
    !isSupportedSiteLocale(site, locale) ||
    !isSupportedSiteLocale(site, page.locale) ||
    page.mode.isEditing ||
    page.mode.isPreview ||
    page.mode.isDesignLibrary
  ) {
    return null;
  }

  try {
    const { item } = await client.getData<ItemUrlResult>(query, { id, language: locale });
    if (
      !item ||
      identity(item.id) !== identity(id) ||
      item.language?.name !== locale ||
      item.url?.siteName !== site
    ) {
      return null;
    }

    const path = routePath(item.url.path, locale);
    if (!path) return null;
    const isCurrentPath =
      locale === page.locale &&
      path.length === currentPath.length &&
      path.every((part, index) => part === currentPath[index]);
    const target = isCurrentPath ? page : await client.getPage(path, { site, locale });
    return matchesPage(target, id, site, locale) ? path : null;
  } catch {
    // Do not log SDK errors: they can contain endpoint URLs with context IDs.
    return null;
  }
}
