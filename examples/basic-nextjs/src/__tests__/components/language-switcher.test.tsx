import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { LanguageNavigationContext, LanguageSwitcher } from '@/lib/language-navigation';
import type { PageLanguageNavigation } from '@/lib/page-languages';
import { VarGroup as Header } from '@/components/uiim/navigation/NavigationHeader';

const push = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));
jest.mock('@/lib/search-ui/TypeaheadSearchBox', () => ({ TypeaheadSearchBox: () => null }));
jest.mock('@sitecore-content-sdk/nextjs', () => ({
  Text: ({ field }: { field?: { value?: string } }) => <span>{field?.value}</span>,
  NextImage: () => <svg aria-label="Logo" />,
  Link: ({
    field,
    children,
    ...props
  }: {
    field?: { value?: { href?: string } };
    children?: React.ReactNode;
  }) => (
    <a {...props} href={field?.value?.href}>
      {children}
    </a>
  ),
}));

function navigation(site: 'Italy' | 'Spain', locale: string): PageLanguageNavigation {
  const local = site === 'Italy' ? 'it-IT' : 'es-ES';
  return {
    locale,
    disabled: false,
    options: [
      { locale: local, href: '/About' },
      { locale: 'en', href: '/en/About' },
    ],
  };
}

const wrap = (nav: PageLanguageNavigation | null, children = <LanguageSwitcher />) =>
  render(
    <LanguageNavigationContext.Provider value={nav}>{children}</LanguageNavigationContext.Provider>,
  );

beforeEach(() => {
  push.mockClear();
  window.history.replaceState({}, '', '/');
});

test.each([
  ['Italy', 'it-IT', 'Lingua', 'Italiano'],
  ['Italy', 'en', 'Language', 'Italiano'],
  ['Spain', 'es-ES', 'Idioma', 'Español'],
  ['Spain', 'en', 'Language', 'Español'],
] as const)(
  '%s / %s has accessible native language names and the current selection',
  (site, locale, label, name) => {
    wrap(navigation(site, locale));
    expect(screen.getByRole('combobox', { name: label })).toHaveValue(locale);
    expect(screen.getAllByRole('option')).toHaveLength(2);
    expect(screen.getByRole('option', { name })).toBeVisible();
    expect(screen.getByRole('option', { name: 'English' })).toBeVisible();
  },
);

test('keeps the page, query string and anchor when switching to the market default', () => {
  window.history.replaceState({}, '', '/en/About?campaign=demo#team');
  wrap(navigation('Spain', 'en'));
  fireEvent.change(screen.getByRole('combobox'), { target: { value: 'es-ES' } });
  expect(push).toHaveBeenCalledWith('/About?campaign=demo#team');
});

test('keeps query and hash when switching to English', () => {
  window.history.replaceState({}, '', '/About?q=example#section');
  wrap(navigation('Italy', 'it-IT'));
  fireEvent.change(screen.getByRole('combobox'), { target: { value: 'en' } });
  expect(push).toHaveBeenCalledWith('/en/About?q=example#section');
});

test('does not navigate on selecting the current language', () => {
  wrap(navigation('Italy', 'it-IT'));
  fireEvent.change(screen.getByRole('combobox'), { target: { value: 'it-IT' } });
  expect(push).not.toHaveBeenCalled();
});

test('unavailable translations are disabled and cannot cause navigation', () => {
  const nav = navigation('Spain', 'es-ES');
  nav.options[1].href = null;
  wrap(nav);
  expect(screen.getByRole('option', { name: 'English — no disponible' })).toBeDisabled();
  fireEvent.change(screen.getByRole('combobox'), { target: { value: 'en' } });
  expect(push).not.toHaveBeenCalled();
});

test('editing disables the control', () => {
  wrap({ ...navigation('Italy', 'it-IT'), disabled: true });
  expect(screen.getByRole('combobox')).toBeDisabled();
  fireEvent.change(screen.getByRole('combobox'), { target: { value: 'en' } });
  expect(push).not.toHaveBeenCalled();
});

test('no page language context means no switcher', () => {
  wrap(null);
  expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
});

test('the VarGroup logo keeps English selected when navigating Home', () => {
  const props = {
    params: {},
    page: { siteName: 'vargroup-spain', locale: 'en', mode: {} },
    rendering: {},
    fields: { data: { datasource: { children: { results: [] } } } },
  } as unknown as React.ComponentProps<typeof Header>;
  wrap(navigation('Spain', 'en'), <Header {...props} />);
  expect(screen.getByRole('link')).toHaveAttribute('href', '/en');
});

test('VarGroup header keeps the switcher visible outside the mobile menu and preserves authored links', () => {
  const props = {
    params: { RenderingIdentifier: 'market-header' },
    page: { mode: {} },
    rendering: {},
    fields: {
      data: {
        datasource: {
          brandLogo: { jsonValue: { value: { src: '/logo.svg' } } },
          children: {
            results: [
              {
                id: 'services',
                linkText: { jsonValue: { value: 'Servicios' } },
                linkUrl: { jsonValue: { value: { href: '/services' } } },
              },
            ],
          },
        },
      },
    },
  } as unknown as React.ComponentProps<typeof Header>;
  wrap(navigation('Spain', 'es-ES'), <Header {...props} />);
  expect(screen.getByRole('combobox', { name: 'Idioma' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Servicios' })).toHaveAttribute('href', '/services');
  fireEvent.click(screen.getByRole('button', { name: 'Toggle menu' }));
  expect(screen.getAllByRole('combobox')).toHaveLength(1);
  expect(screen.getAllByRole('link', { name: 'Servicios' })).toHaveLength(2);
});
