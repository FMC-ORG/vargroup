/* SDK image stand-ins deliberately render img elements in these unit tests. */
/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { render } from '@testing-library/react';
import { VarGroupCases, VarGroupNews } from '@/components/uiim/cards/FeatureCardsGrid';
import { VarGroup as Banner } from '@/components/uiim/banners/CTABanner';
import { VarGroup as Footer } from '@/components/uiim/navigation/SiteFooter';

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
    <img src={field?.value?.src} alt={field?.value?.alt} />
  ),
}));
const field = <T,>(value: T) => ({ jsonValue: { value } });
const card = (id: string, withImage = false) => ({
  id,
  cardTitle: field(`Title ${id}`),
  cardDescription: field('<p><small>Category</small></p><p>Editable description</p>'),
  cardImage: field(withImage ? { src: '/photo.jpg', alt: 'Photo' } : {}),
  cardLink: field({ href: `/stories/${id}`, text: `Read ${id}` }),
});
const gridProps = (editing = false) =>
  ({
    params: { styles: 'custom-style', RenderingIdentifier: 'spain-cards' },
    page: { mode: { isEditing: editing } },
    fields: {
      data: {
        datasource: {
          title: field('Casos de éxito'),
          description: field('<p><a href="/stories">Ver más</a></p>'),
          children: { results: [card('banking'), card('handball', true)] },
        },
      },
    },
  }) as unknown as React.ComponentProps<typeof VarGroupCases>;

test('Spain cases render mixed image/text cards with editable fields and accessible links', () => {
  const view = render(<VarGroupCases {...gridProps()} />);
  expect(view.container.querySelector('#spain-cards')).toHaveClass('custom-style');
  expect(view.container.querySelectorAll('article')).toHaveLength(2);
  expect(view.getByRole('img')).toHaveAttribute('alt', 'Photo');
  expect(view.getByRole('link', { name: 'Read banking' })).toHaveAttribute(
    'href',
    '/stories/banking',
  );
  expect(view.getByRole('link', { name: 'Read handball' })).toHaveAttribute(
    'href',
    '/stories/handball',
  );
  expect(view.container.querySelectorAll('[data-sdk-rich]')).toHaveLength(3);
});

test.each([VarGroupCases, VarGroupNews])('%p retains an empty datasource fallback', (Variant) => {
  const props = { params: {}, fields: {} } as React.ComponentProps<typeof Variant>;
  const view = render(<Variant {...props} />);
  expect(view.container.querySelector('.is-empty-hint')).toHaveTextContent('FeatureCardsGrid');
});

test('news displays every authored card including cards beyond the four-card reference', () => {
  const props = gridProps();
  props.fields.data.datasource.children.results = Array.from({ length: 5 }, (_, i) =>
    card(String(i), i === 2),
  ) as typeof props.fields.data.datasource.children.results;
  const view = render(<VarGroupNews {...props} />);
  expect(view.container.querySelectorAll('article')).toHaveLength(5);
  expect(view.getByText('Title 4')).toBeVisible();
});

test('empty card fields remain available in editing mode', () => {
  const props = gridProps(true);
  props.fields.data.datasource.children.results = [
    { id: 'empty' },
  ] as typeof props.fields.data.datasource.children.results;
  const view = render(<VarGroupCases {...props} />);
  expect(view.container.querySelector('article [data-sdk-text]')).not.toBeNull();
  expect(view.container.querySelector('article [data-sdk-rich]')).not.toBeNull();
  expect(view.container.querySelector('article img')).not.toBeNull();
  expect(view.container.querySelector('article a')).not.toBeNull();
});

test('image-only service banner has height without inventing heading text', () => {
  const props = {
    params: {},
    page: { mode: { isEditing: false } },
    fields: {
      Title: { value: '' },
      BackgroundImage: { value: { src: '/services.jpg', alt: 'Services' } },
    },
  } as unknown as React.ComponentProps<typeof Banner>;
  const view = render(<Banner {...props} />);
  expect(view.container.querySelector('section')).toHaveClass('min-h-[520px]');
  expect(view.container.querySelector('h2')).toBeNull();
  expect(view.getByRole('img')).toHaveAttribute('src', '/services.jpg');
});

test('footer uses localised authored copy rather than generic placeholders', () => {
  const props = {
    params: {},
    page: { mode: { isEditing: false } },
    fields: {
      data: {
        datasource: {
          brandLogo: field({ src: '/logo.png', alt: 'Var Group' }),
          brandDescription: field('<p>Descripción española</p>'),
          servicesTitle: field('Servicios'),
          serviceLinks: field('<ul><li><a href="/ciberseguridad">Ciberseguridad</a></li></ul>'),
          legalText: field('IBERIAN UNIT VAR GROUP S.L.'),
          legalLinks: field('<p><a href="/privacidad">Política de privacidad</a></p>'),
        },
      },
    },
  } as unknown as React.ComponentProps<typeof Footer>;
  const view = render(<Footer {...props} />);
  expect(view.getByText('Descripción española')).toBeVisible();
  expect(view.getByRole('link', { name: 'Política de privacidad' })).toHaveAttribute(
    'href',
    '/privacidad',
  );
  expect(view.queryByText('Products')).toBeNull();
  expect(view.queryByText(/BrandName/)).toBeNull();
  expect(view.container.querySelectorAll('[data-sdk-rich]')).toHaveLength(3);
});
