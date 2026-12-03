/** @jest-environment node */
import { getMarketStaticParams } from '../../lib/market-static-params';
import { getMarketCanonical, isSupportedSiteLocale } from '../../lib/markets';
import MarketLayout from '../../app/[site]/[locale]/layout';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '../../i18n/routing';

jest.mock('next/headers', () => ({ draftMode: async () => ({ isEnabled: false }) }));
jest.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));
jest.mock('next-intl/server', () => ({ setRequestLocale: jest.fn() }));
jest.mock('next-intl/routing', () => ({ defineRouting: (config: unknown) => config }));
jest.mock('src/Bootstrap', () => ({ __esModule: true, default: () => null }));

beforeEach(() => jest.clearAllMocks());

test('registers all three locale prefixes', () => {
  expect(routing.locales).toEqual(['en', 'it-IT', 'es-ES']);
});

test.each([
  ['main-website', 'it-IT'],
  ['main-website', 'en'],
  ['vargroup-spain', 'es-ES'],
  ['vargroup-spain', 'en'],
])('renders server HTML in %s / %s and scopes the dictionary', async (site, locale) => {
  const tree = await MarketLayout({ params: Promise.resolve({ site, locale }), children: null });
  expect(tree.type).toBe('html');
  expect(tree.props.lang).toBe(locale);
  expect(setRequestLocale).toHaveBeenCalledWith(`${site}_${locale}`);
});

test.each([
  ['main-website', 'es-ES'],
  ['vargroup-spain', 'it-IT'],
  ['vargroup-spain', 'fr'],
  ['unrelated-site', 'en'],
])('rejects unsupported site/locale %s / %s without silently translating', async (site, locale) => {
  expect(isSupportedSiteLocale(site, locale)).toBe(false);
  await expect(
    MarketLayout({ params: Promise.resolve({ site, locale }), children: null }),
  ).rejects.toThrow('NEXT_NOT_FOUND');
  expect(setRequestLocale).not.toHaveBeenCalled();
});

test.each([
  ['main-website', 'it-IT', [], 'https://vargroup.vercel.app/'],
  ['main-website', 'en', [], 'https://vargroup.vercel.app/en'],
  ['vargroup-spain', 'es-ES', ['About'], 'https://vargroup-es.vercel.app/About'],
  ['vargroup-spain', 'en', ['About'], 'https://vargroup-es.vercel.app/en/About'],
  [
    'vargroup-spain',
    'es-ES',
    ['Quiénes somos'],
    'https://vargroup-es.vercel.app/Qui%C3%A9nes%20somos',
  ],
])(
  'canonical for %s / %s retains the correct origin and language',
  (site, locale, path, expected) => {
    expect(getMarketCanonical(site, locale, path as string[])).toBe(expected);
  },
);

test('does not advertise a canonical for an unsupported translation', () => {
  expect(getMarketCanonical('vargroup-spain', 'it-IT')).toBeUndefined();
});

test('generates both markets, each with its own supported languages, once', async () => {
  const client = {
    getAppRouterStaticParams: jest.fn(async (sites: string[], languages?: string[]) =>
      (languages || []).map((locale) => ({ site: sites[0], locale, path: [] as string[] })),
    ),
  };
  const result = await getMarketStaticParams(client, [
    { name: 'main-website' },
    { name: 'main-website' }, // SDK-generated fallback + discovered site
    { name: 'vargroup-spain' },
    { name: 'unrelated-site' },
  ]);
  expect(client.getAppRouterStaticParams.mock.calls).toEqual([
    [['main-website'], ['it-IT', 'en']],
    [['vargroup-spain'], ['es-ES', 'en']],
  ]);
  expect(result).toHaveLength(4);
  expect(result).toContainEqual({ site: 'vargroup-spain', locale: 'en', path: [] });
});

test('fails clearly before generating a silently incomplete single-site build', async () => {
  const client = { getAppRouterStaticParams: jest.fn() };
  await expect(getMarketStaticParams(client, [{ name: 'main-website' }])).rejects.toThrow(
    'vargroup-spain',
  );
  expect(client.getAppRouterStaticParams).not.toHaveBeenCalled();
});
