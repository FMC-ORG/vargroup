/* SDK image stand-ins deliberately render img elements in unit tests. */
/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { Intranet as Header } from '@/components/uiim/navigation/NavigationHeader';
import { Intranet as Hero } from '@/components/uiim/banners/HeroBannerCarousel';
import { Intranet as Intro } from '@/components/uiim/content/RichTextBlock';
import { Intranet as Banner } from '@/components/uiim/banners/CTABanner';
import { Intranet as Highlight } from '@/components/uiim/content/FeatureHighlight';
import { Intranet as Footer } from '@/components/uiim/navigation/SiteFooter';
import { IntranetQuickLinks, IntranetNews } from '@/components/uiim/cards/FeatureCardsGrid';
import { intranetSectionId } from '@/lib/intranet-presentation';

type MockFieldProps<T> = { field?: { value?: T }; [prop: string]: unknown };
jest.mock('@sitecore-content-sdk/nextjs', () => ({
  Text: ({ field, tag = 'span', ...props }: MockFieldProps<string> & { tag?: string }) =>
    React.createElement(tag, { ...props, 'data-sdk-text': true }, field?.value),
  RichText: ({ field, ...props }: MockFieldProps<string>) => (
    <div {...props} data-sdk-rich dangerouslySetInnerHTML={{ __html: field?.value || '' }} />
  ),
  NextImage: ({ field, ...props }: MockFieldProps<{ src?: string; alt?: string }>) => (
    <img {...props} src={field?.value?.src || undefined} alt={field?.value?.alt} />
  ),
  Link: ({
    field,
    children,
    ...props
  }: MockFieldProps<{ href?: string; text?: string }> & { children?: React.ReactNode }) => (
    <a {...props} href={field?.value?.href}>
      {children || field?.value?.text}
    </a>
  ),
}));
jest.mock('@/components/uiim/media/SmartMedia', () => ({
  SmartMedia: ({ field }: MockFieldProps<{ src?: string; alt?: string }>) => (
    <img src={field?.value?.src || undefined} alt={field?.value?.alt} />
  ),
}));
jest.mock('@/lib/search-ui/TypeaheadSearchBox', () => ({ TypeaheadSearchBox: () => null }));
jest.mock('@/lib/language-navigation', () => ({
  LanguageSwitcher: () => (
    <select aria-label="Language">
      <option>English</option>
    </select>
  ),
}));
const field = <T,>(value: T) => ({ jsonValue: { value } });
const base = {
  params: { styles: 'authored-style', DynamicPlaceholderId: '9' },
  page: { siteName: 'intranet', locale: 'en', mode: { isEditing: false } },
};
const card = (i: number) => ({
  id: String(i),
  cardTitle: field('Resource ' + i),
  cardDescription: field('<p>Editable guidance</p>'),
  cardImage: field({ src: '/approved.jpg', alt: 'Approved illustration' }),
  cardLink: field({ href: '#intranet-13', text: 'Explore ' + i }),
});
const grid = {
  ...base,
  fields: {
    data: {
      datasource: {
        title: field('Employee resources'),
        description: field('<p>Demo tools</p>'),
        children: { results: Array.from({ length: 11 }, (_, i) => card(i)) },
      },
    },
  },
} as unknown as React.ComponentProps<typeof IntranetQuickLinks>;

test.each([Header, Hero, Intro, Banner, Highlight, Footer, IntranetQuickLinks, IntranetNews])(
  '%p retains its datasource fallback',
  (Variant) => {
    // This negative fixture deliberately omits the required datasource fields.
    const FallbackVariant = Variant as unknown as React.ComponentType<
      typeof base & { fields: undefined }
    >;
    const view = render(<FallbackVariant {...base} fields={undefined} />);
    expect(view.container.querySelector('.is-empty-hint')).not.toBeNull();
  },
);

test('authored rendering identifiers win over stable instance anchors', () => {
  expect(intranetSectionId({ RenderingIdentifier: 'custom', DynamicPlaceholderId: '9' })).toBe(
    'custom',
  );
  expect(intranetSectionId({ DynamicPlaceholderId: '9' })).toBe('intranet-9');
  expect(intranetSectionId({})).toBeUndefined();
});

test.each([IntranetQuickLinks, IntranetNews])(
  '%p shows every resource and SDK field',
  (Variant) => {
    const view = render(<Variant {...grid} />);
    expect(view.container.querySelector('#intranet-9')).toHaveClass('authored-style');
    expect(view.getByText('Resource 10')).toBeVisible();
    expect(view.getAllByRole('link')).toHaveLength(11);
    expect(view.getByRole('link', { name: 'Explore 0: Resource 0' })).toHaveAttribute(
      'href',
      '#intranet-13',
    );
    expect(view.container.querySelectorAll('[data-sdk-rich]')).toHaveLength(12);
  },
);

test('quick links do not reuse marketing thumbnails but keep images editable', () => {
  const view = render(<IntranetQuickLinks {...grid} />);
  expect(view.queryAllByRole('img')).toHaveLength(0);
  view.rerender(<IntranetNews {...grid} />);
  expect(view.getAllByRole('img')).toHaveLength(11);
});

test.each([IntranetQuickLinks, IntranetNews])(
  '%p exposes empty card fields in editing',
  (Variant) => {
    const props = {
      ...grid,
      page: { mode: { isEditing: true } },
      fields: { data: { datasource: { children: { results: [{ id: 'empty' }] } } } },
    } as unknown as React.ComponentProps<typeof Variant>;
    const view = render(<Variant {...props} />);
    expect(view.container.querySelector('h3[data-sdk-text]')).not.toBeNull();
    expect(view.container.querySelector('img')).not.toBeNull();
    expect(view.container.querySelector('a')).not.toBeNull();
    expect(view.container.querySelector('[data-sdk-rich]')).not.toBeNull();
  },
);

test('static briefing shows every slide and only one h1', () => {
  const props = {
    ...base,
    fields: {
      data: {
        datasource: {
          title: field('Welcome to your employee hub'),
          children: {
            results: Array.from({ length: 4 }, (_, i) => ({
              id: String(i),
              slideTitle: field('Communication ' + i),
              slideSubtitle: field('<p>Internal update</p>'),
              slideImage: field({ src: '/approved.jpg', alt: 'Approved illustration' }),
              primaryLink: field({ href: '#intranet-10', text: 'Read update ' + i }),
            })),
          },
        },
      },
    },
  } as unknown as React.ComponentProps<typeof Hero>;
  const view = render(<Hero {...props} />);
  expect(view.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  expect(view.container.querySelectorAll('article')).toHaveLength(4);
  expect(view.getByText('Communication 3')).toBeVisible();
  expect(view.queryByRole('button', { name: /next|previous/i })).toBeNull();
});

test('compact message and help remain authored, including blank editing fields', () => {
  const props = {
    ...base,
    page: { mode: { isEditing: true } },
    fields: {},
  } as unknown as React.ComponentProps<typeof Banner>;
  const view = render(<Banner {...props} />);
  expect(view.container.querySelector('h2[data-sdk-text]')).not.toBeNull();
  expect(view.container.querySelectorAll('a')).toHaveLength(2);
  expect(view.container.querySelector('[data-sdk-rich]')).not.toBeNull();
});

test('employee navigation uses the locale home, exposes language and closes with Escape', () => {
  const props = {
    ...base,
    fields: {
      data: {
        datasource: {
          brandLogo: field({ src: '/logo.png', alt: 'Var Group' }),
          ctaLabel: field('HR and IT help'),
          ctaLink: field({ href: '#intranet-13' }),
          children: {
            results: [
              { id: 'news', linkText: field('News'), linkUrl: field({ href: '#intranet-10' }) },
            ],
          },
        },
      },
    },
  } as unknown as React.ComponentProps<typeof Header>;
  const view = render(<Header {...props} />);
  expect(view.getByRole('link', { name: 'Var Group' })).toHaveAttribute('href', '/en');
  expect(view.getByRole('combobox', { name: 'Language' })).toBeVisible();
  const button = view.getByRole('button', { name: 'Toggle navigation' });
  expect(button).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  fireEvent.keyDown(button, { key: 'Escape' });
  expect(button).toHaveAttribute('aria-expanded', 'false');
});

test('employee footer shows the authored demo disclaimer and resource links', () => {
  const props = {
    ...base,
    fields: {
      data: {
        datasource: {
          brandDescription: field('<p>Employee experience</p>'),
          servicesTitle: field('Help'),
          serviceLinks: field('<a href="#intranet-13">Help information</a>'),
          legalText: field('Demo only — no private employee data'),
          legalLinks: field('<a href="#intranet-9">Resources</a>'),
        },
      },
    },
  } as unknown as React.ComponentProps<typeof Footer>;
  const view = render(<Footer {...props} />);
  expect(view.getByText('Demo only — no private employee data')).toBeVisible();
  expect(view.getByRole('link', { name: 'Help information' })).toHaveAttribute(
    'href',
    '#intranet-13',
  );
  expect(view.queryByText('Products')).toBeNull();
});
