/* SDK media stand-ins are deliberately plain images in these unit tests. */
/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { VarGroupService as Hero } from '@/components/uiim/banners/HeroBanner';
import {
  VarGroupServiceIntro as Intro,
  VarGroupServiceBand as Band,
} from '@/components/uiim/content/RichTextBlock';
import { VarGroupCapabilities as Capabilities } from '@/components/uiim/cards/FeatureCardsGrid';
import * as GridVariants from '@/components/uiim/cards/FeatureCardsGrid';
import {
  VarGroupServiceStory as Story,
  VarGroupServiceContact as Contact,
} from '@/components/uiim/banners/CTABanner';

type SimpleProps = React.ComponentProps<typeof Hero> &
  React.ComponentProps<typeof Intro> &
  React.ComponentProps<typeof Contact>;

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
  Link: ({ field, ...props }: MockFieldProps<{ href?: string; text?: string }>) => (
    <a {...props} href={field?.value?.href}>
      {field?.value?.text}
    </a>
  ),
}));
jest.mock('@/components/uiim/media/SmartMedia', () => ({
  SmartMedia: ({ field }: MockFieldProps<{ src?: string; alt?: string }>) => (
    <img src={field?.value?.src || undefined} alt={field?.value?.alt} />
  ),
}));
const base = {
  params: {
    styles: 'authored-style',
    RenderingIdentifier: 'authored-id',
    DynamicPlaceholderId: '3',
  },
  page: { mode: { isEditing: false } },
};
const simple = (editing = false, blank = false) => ({
  ...base,
  page: { mode: { isEditing: editing } },
  fields: {
    Title: { value: blank ? '' : 'Digital Experience' },
    Subtitle: { value: blank ? '' : '<p>Editable subtitle</p>' },
    Body: { value: blank ? '' : '<p>Editable body</p>' },
    Description: { value: blank ? '' : '<p>Editable description</p>' },
    HeroImage: { value: blank ? {} : { src: '/hero.jpg', alt: 'Designer at work' } },
    BackgroundImage: { value: blank ? {} : { src: '/story.jpg', alt: 'Exploring a website' } },
    PrimaryLink: {
      value: blank ? {} : { href: '#service-capabilities-3', text: 'Explore our expertise' },
    },
    SecondaryLink: { value: {} },
  },
});
const field = <T,>(value: T) => ({ jsonValue: { value } });
const grid = (editing = false, count = 6) =>
  ({
    ...base,
    page: { mode: { isEditing: editing } },
    fields: {
      data: {
        datasource: {
          title: field(''),
          description: field(''),
          children: {
            results: Array.from({ length: count }, (_, i) => ({
              id: String(i),
              cardTitle: field(`Capability ${i + 1}`),
              cardDescription: field('<p>Editable expertise</p>'),
              cardImage: field({}),
              cardLink: field({}),
            })),
          },
        },
      },
    },
  }) as unknown as React.ComponentProps<typeof Capabilities>;

test('service hero has one H1, authored media/CTA and preserves wrapper parameters', () => {
  const view = render(<Hero {...(simple() as unknown as React.ComponentProps<typeof Hero>)} />);
  expect(view.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  expect(view.getByRole('img')).toHaveAttribute('alt', 'Designer at work');
  expect(view.getByRole('link')).toHaveAttribute('href', '#service-capabilities-3');
  expect(view.container.querySelector('#authored-id')).toHaveClass('authored-style');
});

test.each([Intro, Band, Story, Contact])(
  '%p keeps authored headings at H2 and text editable',
  (Variant) => {
    const view = render(<Variant {...(simple() as unknown as SimpleProps)} />);
    expect(view.getByRole('heading', { level: 2 })).toHaveTextContent('Digital Experience');
    expect(view.container.querySelector('[data-sdk-rich]')).not.toBeNull();
    expect(view.container.querySelector('#authored-id')).toHaveClass('authored-style');
    expect(view.container.querySelector('h1')).toBeNull();
  },
);

test.each([Hero, Intro, Band, Story, Contact])(
  '%p retains an empty-datasource fallback',
  (Variant) => {
    const view = render(
      <Variant {...({ ...base, fields: undefined } as unknown as SimpleProps)} />,
    );
    expect(view.container.querySelector('.is-empty-hint')).not.toBeNull();
  },
);

test.each([Hero, Intro, Band, Story, Contact])(
  '%p exposes blank authored fields in editing mode',
  (Variant) => {
    const view = render(<Variant {...(simple(true, true) as unknown as SimpleProps)} />);
    expect(view.container.querySelector('[data-sdk-text]')).not.toBeNull();
    expect(view.container.querySelector('[data-sdk-rich]')).not.toBeNull();
    if ([Hero, Story, Contact].includes(Variant as typeof Hero)) {
      expect(view.container.querySelector('img')).not.toBeNull();
      expect(view.container.querySelectorAll('a')).toHaveLength(2);
    }
  },
);

test('optional blank headings and links do not leak datasource names into public banners', () => {
  const view = render(
    <Story {...(simple(false, true) as unknown as React.ComponentProps<typeof Story>)} />,
  );
  expect(view.container.querySelector('h2')).toBeNull();
  expect(view.container.querySelector('a')).toBeNull();
});

test('capabilities render all authorable children as native, initially collapsed disclosures', () => {
  const view = render(<Capabilities {...grid(false, 7)} />);
  expect(view.container.querySelectorAll('details')).toHaveLength(7);
  expect(view.container.querySelectorAll('summary')).toHaveLength(7);
  expect(view.container.querySelectorAll('details[open]')).toHaveLength(0);
  expect(view.getByText('Capability 7')).toBeInTheDocument();
  expect(view.container.querySelector('#authored-id')).toHaveClass('authored-style');
});

test('capability deep-link fallback is instance-specific; authored identifiers take precedence', () => {
  const props = grid();
  delete props.params.RenderingIdentifier;
  const view = render(<Capabilities {...props} />);
  expect(view.container.querySelector('#service-capabilities-3')).not.toBeNull();
  props.params.RenderingIdentifier = 'custom-capabilities';
  view.rerender(<Capabilities {...props} />);
  expect(view.container.querySelector('#custom-capabilities')).not.toBeNull();
  expect(view.container.querySelector('#service-capabilities-3')).toBeNull();
});

test('editing opens all details, prevents summary collapse and exposes empty child fields', () => {
  const props = grid(true, 1);
  props.fields.data.datasource.children.results = [
    { id: 'empty' },
  ] as typeof props.fields.data.datasource.children.results;
  const view = render(<Capabilities {...props} />);
  const details = view.container.querySelector('details');
  expect(details).toHaveAttribute('open');
  fireEvent.click(view.container.querySelector('summary')!);
  expect(details).toHaveAttribute('open');
  expect(details?.querySelector('[data-sdk-text]')).not.toBeNull();
  expect(details?.querySelector('[data-sdk-rich]')).not.toBeNull();
  expect(details?.querySelector('img')).not.toBeNull();
  expect(details?.querySelector('a')).not.toBeNull();
  expect(view.container.querySelector('section')).not.toHaveClass('-mb-40');
});

test('an empty capability collection neither overlaps the next section nor invents cards', () => {
  const view = render(<Capabilities {...grid(false, 0)} />);
  expect(view.container.querySelector('details')).toBeNull();
  expect(view.container.querySelector('section')).not.toHaveClass('-mb-40');
});

test.each(Object.entries(GridVariants))(
  '%s renders catalog references instead of child copies',
  (_, Variant) => {
    const props = grid(false, 1);
    const datasource = props.fields.data.datasource;
    const target = {
      ...datasource.children.results[0],
      id: 'service-id',
      cardTitle: field('Catalog service'),
    };
    datasource.selectedServices = { value: '{SERVICE-ID}', targetItems: [target] };
    const view = render(<Variant {...props} />);
    expect(view.getAllByText('Catalog service').length).toBeGreaterThan(0);
    expect(view.queryByText('Capability 1')).toBeNull();
  },
);

test('a selected blank catalog field remains editable', () => {
  const props = grid(true, 0);
  props.fields.data.datasource.selectedServices = {
    value: 'blank',
    targetItems: [
      {
        id: 'blank',
        cardTitle: field(''),
        cardDescription: field(''),
        cardImage: field({}),
        cardLink: field({}),
      },
    ],
  };
  const view = render(<Capabilities {...props} />);
  expect(view.container.querySelector('details [data-sdk-text]')).not.toBeNull();
  expect(view.container.querySelector('details [data-sdk-rich]')).not.toBeNull();
});

test('missing capability datasource keeps the standard fallback', () => {
  const view = render(
    <Capabilities
      {...({ ...base, fields: {} } as unknown as React.ComponentProps<typeof Capabilities>)}
    />,
  );
  expect(view.container.querySelector('.is-empty-hint')).toHaveTextContent('FeatureCardsGrid');
});
