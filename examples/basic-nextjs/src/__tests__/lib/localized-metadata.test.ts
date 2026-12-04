/** @jest-environment node */
import { generateMetadata } from '../../app/[site]/[locale]/[[...path]]/page';
import client from 'src/lib/sitecore-client';
import { draftMode } from 'next/headers';

jest.mock('../../../sitecore.config', () => ({ __esModule: true, default: {} }));
// Mock the aliases' resolved paths; a leading dot otherwise makes Jest scope the mock to this file.
jest.mock('../../../.sitecore/sites.json', () => [], { virtual: true });
jest.mock('../../../.sitecore/component-map', () => ({}));
jest.mock('src/Layout', () => ({ __esModule: true, default: () => null }));
jest.mock('src/Providers', () => ({ __esModule: true, default: () => null }));
jest.mock('next-intl', () => ({ NextIntlClientProvider: () => null }));
jest.mock('next-intl/server', () => ({ setRequestLocale: jest.fn() }));
jest.mock('next/headers', () => ({ draftMode: jest.fn() }));
jest.mock('@sitecore-content-sdk/nextjs', () => ({ getPageMetadata: () => ({ title: 'About' }) }));
jest.mock('@sitecore-content-sdk/nextjs/editing', () => ({
  isDesignLibraryPreviewData: jest.fn(),
}));
jest.mock('src/lib/sitecore-client', () => ({
  __esModule: true,
  default: { getData: jest.fn(), getPage: jest.fn() },
}));

const metadata = (locale = 'es-ES') =>
  generateMetadata({
    params: Promise.resolve({ site: 'vargroup-spain', locale, path: ['About'] }),
  });

beforeEach(() => {
  jest.clearAllMocks();
  (draftMode as jest.Mock).mockResolvedValue({ isEnabled: false });
  (client.getPage as jest.Mock).mockImplementation((_path, options) =>
    Promise.resolve({
      siteName: options.site,
      locale: options.locale,
      mode: {},
      layout: {
        sitecore: { route: { itemId: '{ABC}', itemLanguage: options.locale }, context: {} },
      },
    }),
  );
  (client.getData as jest.Mock).mockImplementation((_query, variables) =>
    Promise.resolve({
      item: {
        id: 'abc',
        language: { name: variables.language },
        url: {
          siteName: 'vargroup-spain',
          path: variables.language === 'en' ? '/en/about-us' : '/quienes-somos',
        },
      },
    }),
  );
});

test.each([
  ['es-ES', 'https://vargroup-es.vercel.app/quienes-somos'],
  ['en', 'https://vargroup-es.vercel.app/en/about-us'],
])(
  'canonical for legacy /About in %s uses the verified preferred URL',
  async (locale, expected) => {
    const result = await metadata(locale);
    expect(result.alternates?.canonical).toBe(expected);
    expect(result.title).toBe('About');
  },
);

test('canonical stays on the request path during a URL lookup outage', async () => {
  (client.getData as jest.Mock).mockRejectedValue(new Error('Unavailable'));
  expect((await metadata()).alternates?.canonical).toBe('https://vargroup-es.vercel.app/About');
});

test('canonical does not point at a new URL until the route is available', async () => {
  (client.getPage as jest.Mock)
    .mockResolvedValueOnce({
      siteName: 'vargroup-spain',
      locale: 'es-ES',
      mode: {},
      layout: { sitecore: { route: { itemId: 'abc', itemLanguage: 'es-ES' }, context: {} } },
    })
    .mockResolvedValueOnce(null);
  expect((await metadata()).alternates?.canonical).toBe('https://vargroup-es.vercel.app/About');
});

test('draft metadata does not make the new URL lookup', async () => {
  (draftMode as jest.Mock).mockResolvedValue({ isEnabled: true });
  expect((await metadata()).alternates?.canonical).toBe('https://vargroup-es.vercel.app/About');
  expect(client.getData).not.toHaveBeenCalled();
});

test('does not advertise a canonical for a missing route', async () => {
  (client.getPage as jest.Mock).mockResolvedValue(null);
  expect((await metadata()).alternates).toBeUndefined();
  expect(client.getData).not.toHaveBeenCalled();
});
