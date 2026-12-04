/** @jest-environment node */
import type { Page, ComponentRendering } from '@sitecore-content-sdk/nextjs';
import { SiteResolver } from '@sitecore-content-sdk/content/site';
import { withIntranetPresentation, withIntranetSite } from '../../lib/intranet-demo';

const bindings = [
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
];

function page(): Page {
  return {
    siteName: 'intranet',
    locale: 'en',
    mode: {
      name: 'normal' as Page['mode']['name'],
      isNormal: true,
      isEditing: false,
      isPreview: false,
      isDesignLibrary: false,
      designLibrary: { isVariantGeneration: false },
    },
    layout: {
      sitecore: {
        context: {},
        route: {
          name: 'Home',
          itemId: '{F39CB4F3-FFEE-4D56-8B56-A7039E21F420}',
          placeholders: {
            root: [
              {
                componentName: 'PartialDesignDynamicPlaceholder',
                placeholders: {
                  content: bindings.map(([dataSource, componentName, FieldNames], index) => ({
                    componentName,
                    dataSource: `{${dataSource.toUpperCase()}}`,
                    uid: `instance-${index}`,
                    params: {
                      FieldNames,
                      styles: 'authored-style',
                      RenderingIdentifier: 'authored-id',
                    },
                    fields: { Title: { value: 'CMS copy', editable: '<span>CMS copy</span>' } },
                  })),
                },
              },
            ],
          },
        },
      },
    },
  };
}
const renderings = (p: Page) =>
  (p.layout.sitecore.route!.placeholders.root[0] as ComponentRendering).placeholders!
    .content as ComponentRendering[];

it('selects all ten demo presentations without changing bindings, fields, order or other params', () => {
  const source = page();
  const before = JSON.stringify(source);
  const result = withIntranetPresentation(source);
  expect(JSON.stringify(source)).toBe(before);
  expect(renderings(result).map((r) => r.params?.FieldNames)).toEqual(bindings.map((b) => b[3]));
  renderings(result).forEach((rendering, index) => {
    expect(rendering).toEqual({
      ...renderings(source)[index],
      params: {
        ...renderings(source)[index].params,
        FieldNames: bindings[index][3],
      },
    });
  });
});

it.each(['main-website', 'vargroup-spain'])(
  'does not change %s, even with copied instance IDs',
  (site) => {
    const source = page();
    source.siteName = site;
    expect(withIntranetPresentation(source)).toBe(source);
  },
);

it.each([
  [1, 'ba9602a9-1ae9-47da-af77-ba4965816dd6', 'Intranet'],
  [4, 'bc322818-fffb-4364-9d49-b55e3bf5b3f3', 'IntranetQuickLinks'],
  [5, 'c5884997-1a81-482b-b601-03e12f1890df', 'IntranetNews'],
] as const)(
  'keeps the employee presentation for dedicated datasource %s / %s',
  (index, id, variant) => {
    const source = page();
    renderings(source)[index].dataSource = id;
    const result = renderings(withIntranetPresentation(source))[index];
    expect(result.dataSource).toBe(id);
    expect(result.params?.FieldNames).toBe(variant);
    expect(result.fields).toEqual(renderings(source)[index].fields);
  },
);

it('does not change other Intranet pages', () => {
  const source = page();
  source.layout.sitecore.route!.itemId = 'another-page';
  expect(withIntranetPresentation(source)).toBe(source);
});

it.each(['isEditing', 'isPreview', 'isDesignLibrary'] as const)(
  'leaves %s entirely controlled by CMS',
  (key) => {
    const source = page();
    source.mode[key] = true;
    expect(withIntranetPresentation(source)).toBe(source);
  },
);

it('respects explicit variant choices and new/rebound components', () => {
  const source = page();
  const entries = renderings(source);
  entries[0].params!.FieldNames = 'Default';
  entries[1].dataSource = 'another-datasource';
  entries[2].componentName = 'another-component';
  const result = renderings(withIntranetPresentation(source));
  expect(result.slice(0, 3)).toEqual(entries.slice(0, 3));
});

it('does not invent a default when the legacy variant is absent', () => {
  const source = page();
  renderings(source)[0].params = undefined;
  expect(renderings(withIntranetPresentation(source))[0]).toEqual(renderings(source)[0]);
});

const sites = [
  { name: 'main-website', hostName: '*|vargroup.vercel.app', language: 'it-IT' },
  { name: 'vargroup-spain', hostName: 'vargroup-es.vercel.app|*', language: 'es-ES' },
];
it('adds only the confirmed Intranet host without mutating published discovery', () => {
  const result = withIntranetSite(sites);
  expect(sites).toHaveLength(2);
  expect(result.slice(1)).toEqual(sites);
  const resolver = new SiteResolver(result);
  expect(resolver.getByHost('vargroup-intranet.vercel.app').name).toBe('intranet');
  expect(resolver.getByHost('vargroup.vercel.app').name).toBe('main-website');
  expect(resolver.getByHost('vargroup-es.vercel.app').name).toBe('vargroup-spain');
});

it('retains CMS discovery once Intranet is published, without duplicates or overwritten settings', () => {
  const published = [...sites, { name: 'intranet', hostName: 'authored.example', language: 'en' }];
  expect(withIntranetSite(published)).toEqual(published);
});
