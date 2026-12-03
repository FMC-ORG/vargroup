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

test.each([
  ['main-website', 'it-IT', 'en', '/en/About', '/About'],
  ['main-website', 'en', 'it-IT', '/About', '/en/About'],
  ['vargroup-spain', 'es-ES', 'en', '/en/About', '/About'],
  ['vargroup-spain', 'en', 'es-ES', '/About', '/en/About'],
])(
  'resolves %s/%s to the same page in %s',
  async (site, locale, target, targetHref, currentHref) => {
    const client = { getPage: jest.fn().mockResolvedValue(page(site, target, 'abc')) };
    const nav = await getPageLanguages(page(site, locale), ['About'], client);
    expect(nav?.options.find((o) => o.locale === target)?.href).toBe(targetHref);
    expect(nav?.options.find((o) => o.locale === locale)?.href).toBe(currentHref);
    expect(client.getPage).toHaveBeenCalledTimes(1);
    expect(client.getPage).toHaveBeenCalledWith(['About'], { site, locale: target });
  },
);

test('home switches to /en without leaking internal site or locale segments', async () => {
  const client = { getPage: jest.fn().mockResolvedValue(page('vargroup-spain', 'en')) };
  const nav = await getPageLanguages(page(), [], client);
  expect(nav?.options).toEqual([
    { locale: 'es-ES', href: '/' },
    { locale: 'en', href: '/en' },
  ]);
});

test.each([
  null,
  page('vargroup-spain', 'en', 'different-item'),
  page('main-website', 'en'),
  { ...page('vargroup-spain', 'es-ES'), locale: 'en' },
])(
  'does not advertise a missing, wrong-page, wrong-market or fallback translation',
  async (alternate) => {
    const client = { getPage: jest.fn().mockResolvedValue(alternate) };
    const nav = await getPageLanguages(page(), ['About'], client);
    expect(nav?.options.find((o) => o.locale === 'en')?.href).toBeNull();
  },
);

test('a failed availability lookup does not fail the page or invent a link', async () => {
  const client = { getPage: jest.fn().mockRejectedValue(new Error('Unavailable')) };
  const nav = await getPageLanguages(page(), ['About'], client);
  expect(nav?.options.find((o) => o.locale === 'en')?.href).toBeNull();
});

test.each(['isEditing', 'isPreview', 'isDesignLibrary'] as const)(
  'disables switching in %s without delivery calls',
  async (mode) => {
    const p = page();
    p.mode[mode] = true;
    const client = { getPage: jest.fn() };
    const nav = await getPageLanguages(p, [], client);
    expect(nav?.disabled).toBe(true);
    expect(nav?.options.every((o) => o.href === null)).toBe(true);
    expect(client.getPage).not.toHaveBeenCalled();
  },
);

test('omits controls for unknown markets', async () => {
  const client = { getPage: jest.fn() };
  expect(await getPageLanguages(page('another-site'), [], client)).toBeNull();
  expect(client.getPage).not.toHaveBeenCalled();
});
