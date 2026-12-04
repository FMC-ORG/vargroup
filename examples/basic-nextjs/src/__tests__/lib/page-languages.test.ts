/** @jest-environment node */
import type { Page } from '@sitecore-content-sdk/nextjs';
import { getPageLanguages } from '../../lib/page-languages';

const page = (site = 'vargroup-spain', locale = 'es-ES', itemId = '{ABC}') =>
  ({
    siteName: site,
    locale,
    mode: {},
    layout: {
      sitecore: { route: { itemId, itemLanguage: locale }, context: { language: locale } },
    },
  }) as Page;

const clientFor = (site = 'vargroup-spain', target = 'en', path = '/About') => ({
  getData: jest.fn().mockImplementation((_query, variables) =>
    Promise.resolve({
      item: { id: 'abc', language: { name: variables.language }, url: { path, siteName: site } },
    }),
  ),
  getPage: jest.fn().mockResolvedValue(page(site, target, 'abc')),
});

test.each([
  ['main-website', 'it-IT', 'en', '/en/About', '/About'],
  ['main-website', 'en', 'it-IT', '/About', '/en/About'],
  ['vargroup-spain', 'es-ES', 'en', '/en/About', '/About'],
  ['vargroup-spain', 'en', 'es-ES', '/About', '/en/About'],
])(
  'resolves %s/%s to the same page in %s',
  async (site, locale, target, targetHref, currentHref) => {
    const client = clientFor(site, target);
    const nav = await getPageLanguages(page(site, locale), ['About'], client);
    expect(nav?.options.find((o) => o.locale === target)?.href).toBe(targetHref);
    expect(nav?.options.find((o) => o.locale === locale)?.href).toBe(currentHref);
    expect(client.getPage).toHaveBeenCalledTimes(1);
    expect(client.getPage).toHaveBeenCalledWith(['About'], { site, locale: target });
    expect(client.getData).toHaveBeenCalledWith(expect.any(String), {
      id: '{ABC}',
      language: target,
    });
  },
);

test('home switches to /en without leaking internal site or locale segments', async () => {
  const client = clientFor('vargroup-spain', 'en', '/');
  const nav = await getPageLanguages(page(), [], client);
  expect(nav?.options).toEqual([
    { locale: 'es-ES', href: '/' },
    { locale: 'en', href: '/en' },
  ]);
});

test.each(['es-ES', 'en'])(
  'switches translated slugs from %s by ID, not path guessing',
  async (locale) => {
    const paths: Record<string, string> = { 'es-ES': '/quienes-somos', en: '/en/about-us' };
    const client = clientFor();
    client.getData.mockImplementation((_query, variables) =>
      Promise.resolve({
        item: {
          id: 'abc',
          language: { name: variables.language },
          url: { path: paths[variables.language], siteName: 'vargroup-spain' },
        },
      }),
    );
    client.getPage.mockImplementation((_path, options) =>
      Promise.resolve(page('vargroup-spain', options.locale)),
    );
    const currentPath = locale === 'en' ? ['about-us'] : ['quienes-somos'];
    const nav = await getPageLanguages(page('vargroup-spain', locale), currentPath, client);
    expect(nav?.options).toEqual([
      { locale: 'es-ES', href: '/quienes-somos' },
      { locale: 'en', href: '/en/about-us' },
    ]);
    expect(client.getPage).toHaveBeenCalledWith(
      locale === 'en' ? ['quienes-somos'] : ['about-us'],
      { site: 'vargroup-spain', locale: locale === 'en' ? 'es-ES' : 'en' },
    );
  },
);

test.each([
  null,
  page('vargroup-spain', 'en', 'different-item'),
  page('main-website', 'en'),
  { ...page('vargroup-spain', 'es-ES'), locale: 'en' },
])(
  'does not advertise a missing, wrong-page, wrong-market or fallback translation',
  async (alternate) => {
    const client = clientFor();
    client.getPage.mockResolvedValue(alternate);
    const nav = await getPageLanguages(page(), ['About'], client);
    expect(nav?.options.find((o) => o.locale === 'en')?.href).toBeNull();
  },
);

test.each(['getPage', 'getData'] as const)(
  'a failed %s lookup does not fail the page or invent a link',
  async (method) => {
    const client = clientFor();
    client[method].mockRejectedValue(new Error('Unavailable'));
    const nav = await getPageLanguages(page(), ['About'], client);
    expect(nav?.options.find((o) => o.locale === 'en')?.href).toBeNull();
    expect(nav?.options.find((o) => o.locale === 'es-ES')?.href).toBe('/About');
  },
);

test.each(['isEditing', 'isPreview', 'isDesignLibrary'] as const)(
  'disables switching in %s without delivery calls',
  async (mode) => {
    const p = page();
    p.mode[mode] = true;
    const client = clientFor();
    const nav = await getPageLanguages(p, [], client);
    expect(nav?.disabled).toBe(true);
    expect(nav?.options.every((o) => o.href === null)).toBe(true);
    expect(client.getPage).not.toHaveBeenCalled();
    expect(client.getData).not.toHaveBeenCalled();
  },
);

test('omits controls for unknown markets', async () => {
  const client = clientFor();
  expect(await getPageLanguages(page('another-site'), [], client)).toBeNull();
  expect(client.getPage).not.toHaveBeenCalled();
  expect(client.getData).not.toHaveBeenCalled();
});
