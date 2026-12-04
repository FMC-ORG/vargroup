/** @jest-environment node */
import type { Page } from '@sitecore-content-sdk/nextjs';
import { getLocalizedPagePath } from '../../lib/localized-page-path';
import { getMarketCanonical } from '../../lib/markets';

const id = '{22EF6BAA-ADA4-4357-8869-F7ED0867B942}';
const compactId = '22ef6baaada443578869f7ed0867b942';
const page = (locale = 'es-ES') =>
  ({
    siteName: 'vargroup-spain',
    locale,
    mode: {},
    layout: {
      sitecore: { route: { itemId: id, itemLanguage: locale }, context: { language: locale } },
    },
  }) as Page;

const item = (path = '/en/about-us', language = 'en', siteName = 'vargroup-spain') => ({
  id: compactId,
  language: { name: language },
  url: { path, siteName },
});

const clientFor = (path = '/en/about-us', locale = 'en') => ({
  getData: jest.fn().mockResolvedValue({ item: item(path, locale) }),
  getPage: jest.fn().mockResolvedValue(page(locale)),
});

test('maps compact Edge IDs to the same dashed Layout Service identity', async () => {
  const client = clientFor();
  expect(await getLocalizedPagePath(page(), 'en', ['quienes-somos'], client)).toEqual(['about-us']);
  expect(client.getData).toHaveBeenCalledWith(
    expect.stringContaining('item(path: $id, language: $language)'),
    { id, language: 'en' },
  );
  expect(client.getPage).toHaveBeenCalledWith(['about-us'], {
    site: 'vargroup-spain',
    locale: 'en',
  });
});

test.each([
  ['/about-us', 'en', ['about-us']],
  ['/en/about-us', 'en', ['about-us']],
  ['/EN/about-us', 'en', ['about-us']],
  ['/es-ES/quienes-somos', 'es-ES', ['quienes-somos']],
  ['/quienes-somos/', 'es-ES', ['quienes-somos']],
  ['/servicios/ciberseguridad', 'es-ES', ['servicios', 'ciberseguridad']],
  ['/Qui%C3%A9nes%20somos', 'es-ES', ['Quiénes somos']],
  ['/', 'es-ES', []],
  ['/en', 'en', []],
])('normalizes %s without duplicate language or encoding', async (path, locale, expected) => {
  const client = clientFor(path as string, locale as string);
  expect(await getLocalizedPagePath(page(), locale as string, ['About'], client)).toEqual(expected);
});

test.each([
  'https://other.example/about',
  '//other.example/about',
  '/en//about',
  'About',
  '/it-IT/about',
  '/en/../about',
  '/en/%2e%2e/about',
  '/en/%2fabout',
  '/en/%5cabout',
  '/en/about?query=x',
  '/en/about#anchor',
  '/en/about%0a',
  '/en/about%22',
  '/en/bad%',
  '/sitecore/content/main/vargroup-spain/Home/About',
  '/vargroup-spain/en/About',
  '/_site_vargroup-spain/About',
  '/en/sitecore/content',
])('rejects non-public, foreign-locale or unsafe path %s', async (path) => {
  const client = clientFor(path);
  expect(await getLocalizedPagePath(page(), 'en', ['About'], client)).toBeNull();
  expect(client.getPage).not.toHaveBeenCalled();
});

test.each([
  null,
  { ...item(), id: 'another-id' },
  item('/en/about-us', 'es-ES'),
  item('/en/about-us', 'en', 'main-website'),
  { ...item(), url: null },
])('requires matching item identity, language and owning site', async (value) => {
  const client = clientFor();
  client.getData.mockResolvedValue({ item: value });
  expect(await getLocalizedPagePath(page(), 'en', ['About'], client)).toBeNull();
  expect(client.getPage).not.toHaveBeenCalled();
});

test('does not trust an updated item URL before that route actually resolves', async () => {
  const client = clientFor();
  client.getPage.mockResolvedValue(null);
  expect(await getLocalizedPagePath(page(), 'en', ['About'], client)).toBeNull();
});

test('current request needs no duplicate layout fetch when its URL already matches', async () => {
  const client = clientFor('/quienes-somos', 'es-ES');
  expect(await getLocalizedPagePath(page(), 'es-ES', ['quienes-somos'], client)).toEqual([
    'quienes-somos',
  ]);
  expect(client.getPage).not.toHaveBeenCalled();
});

test('a legacy item-name alias gets the verified localized canonical', async () => {
  const client = clientFor('/quienes-somos', 'es-ES');
  const path = await getLocalizedPagePath(page(), 'es-ES', ['About'], client);
  expect(getMarketCanonical('vargroup-spain', 'es-ES', path!)).toBe(
    'https://vargroup-es.vercel.app/quienes-somos',
  );
  expect(client.getPage).toHaveBeenCalledWith(['quienes-somos'], {
    site: 'vargroup-spain',
    locale: 'es-ES',
  });
});

test('does not accept a fallback language for the current page either', async () => {
  const current = page();
  current.layout.sitecore.route!.itemLanguage = 'en';
  const client = clientFor('/About', 'es-ES');
  expect(await getLocalizedPagePath(current, 'es-ES', ['About'], client)).toBeNull();
});

test('uses actual context language when route.itemLanguage is unavailable', async () => {
  const current = page();
  delete current.layout.sitecore.route!.itemLanguage;
  const client = clientFor('/About', 'es-ES');
  expect(await getLocalizedPagePath(current, 'es-ES', ['About'], client)).toEqual(['About']);
});

test.each(['isEditing', 'isPreview', 'isDesignLibrary'] as const)(
  'does not query URLs in %s',
  async (mode) => {
    const current = page();
    current.mode[mode] = true;
    const client = clientFor();
    expect(await getLocalizedPagePath(current, 'en', ['About'], client)).toBeNull();
    expect(client.getData).not.toHaveBeenCalled();
    expect(client.getPage).not.toHaveBeenCalled();
  },
);

test.each(['fr', 'it-IT'])('does not query an unsupported locale %s', async (locale) => {
  const client = clientFor();
  expect(await getLocalizedPagePath(page(), locale, ['About'], client)).toBeNull();
  expect(client.getData).not.toHaveBeenCalled();
});
