import type { Page, PlaceholdersData } from '@sitecore-content-sdk/nextjs';
import { getMarket } from './markets';

/** The demo has an approved explicit host even before CMS discovery is republished. */
export function withIntranetSite<T extends { name: string }>(sites: readonly T[]) {
  const market = getMarket('intranet');
  if (!market || sites.some((site) => site.name === market.site)) return [...sites];
  return [
    { name: market.site, hostName: market.hostname, language: market.defaultLocale },
    ...sites,
  ];
}

const identity = (value?: string) => (value ?? '').replace(/[{}-]/g, '').toLowerCase();
const homeId = identity('f39cb4f3-ffee-4d56-8b56-a7039e21f420');

// Employee defaults for the retained content and the three dedicated Intranet collections.
// Unrecognized datasources and explicit non-legacy variant choices are left alone.
const defaults = new Map(
  [
    ['06b7e24c-b98e-4413-b9de-c62b217bc23f', 'NavigationHeader', 'VarGroup', 'Intranet'],
    ['897ed45d-f47c-4089-bd64-10a7ac09a0b5', 'HeroBannerCarousel', 'VarGroup', 'Intranet'],
    ['de7b9f55-24ff-4f3e-bbcd-ea2473bdc0ba', 'RichTextBlock', 'VarGroup', 'Intranet'],
    ['06d963df-f4b2-4922-a984-05a7aab34997', 'CTABanner', 'VarGroup', 'Intranet'],
    ['bf817e72-4ce3-49b2-b862-b1775f267009', 'FeatureCardsGrid', 'VarGroup', 'IntranetQuickLinks'],
    ['c9034a85-823b-4ce9-84f2-b08e46735e29', 'FeatureCardsGrid', 'VarGroup', 'IntranetNews'],
    ['b334d557-bf2d-418e-a60b-b26b3508e6cd', 'FeatureHighlight', 'VarGroup', 'Intranet'],
    ['b8035754-b668-4e2c-9897-920702b974e4', 'FeatureHighlight', 'VarGroupReversed', 'Intranet'],
    ['1d2bd52d-0f94-449e-bae0-d2fcb5ef0f65', 'CTABanner', 'VarGroup', 'Intranet'],
    ['d3be2397-f440-412f-870e-e87e6b43c40e', 'SiteFooter', 'VarGroup', 'Intranet'],
    ['ba9602a9-1ae9-47da-af77-ba4965816dd6', 'HeroBannerCarousel', 'VarGroup', 'Intranet'],
    ['bc322818-fffb-4364-9d49-b55e3bf5b3f3', 'FeatureCardsGrid', 'VarGroup', 'IntranetQuickLinks'],
    ['c5884997-1a81-482b-b601-03e12f1890df', 'FeatureCardsGrid', 'VarGroup', 'IntranetNews'],
  ].map(([datasource, component, legacy, variant]) => [
    identity(datasource),
    { component, legacy, variant },
  ]),
);

function applyDefaults(placeholders?: PlaceholdersData) {
  for (const renderings of Object.values(placeholders ?? {})) {
    for (const rendering of renderings) {
      if (!('componentName' in rendering)) continue;
      const fallback = defaults.get(identity(rendering.dataSource));
      if (
        fallback &&
        fallback.component === rendering.componentName &&
        rendering.params?.FieldNames === fallback.legacy
      ) {
        rendering.params = { ...rendering.params, FieldNames: fallback.variant };
      }
      applyDefaults(rendering.placeholders);
    }
  }
}

/** Runtime presentation only: no CMS writes, draft content, or cached-object mutation. */
export function withIntranetPresentation(page: Page): Page {
  if (
    page.siteName !== 'intranet' ||
    identity(page.layout.sitecore.route?.itemId) !== homeId ||
    page.mode.isEditing ||
    page.mode.isPreview ||
    page.mode.isDesignLibrary
  ) {
    return page;
  }
  const result = { ...page, layout: structuredClone(page.layout) };
  applyDefaults(result.layout.sitecore.route?.placeholders);
  return result;
}
