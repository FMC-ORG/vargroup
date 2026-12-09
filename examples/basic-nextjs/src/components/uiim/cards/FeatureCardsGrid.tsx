'use client';

import React, { JSX, useState, useCallback, useEffect } from 'react';
import { hasRichText, hasText } from '@/lib/field-utils';
import {
  Field,
  ImageField,
  LinkField,
  NextImage as ContentSdkImage,
  Link as ContentSdkLink,
  RichText as ContentSdkRichText,
  Text,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { cn } from '@/lib/utils';
import { intranetSection, intranetSectionId, intranetLink } from '@/lib/intranet-presentation';
import { Card, CardContent } from '@/components/ui/card';
import { getFeatureCards } from '@/lib/feature-card-selection';

interface FeatureCardItemFields {
  id: string;
  cardTitle: { jsonValue: Field<string> };
  cardDescription: { jsonValue: Field<string> };
  cardImage: { jsonValue: ImageField };
  cardLink: { jsonValue: LinkField };
}

interface FeatureCardsGridDatasource {
  title: { jsonValue: Field<string> };
  description: { jsonValue: Field<string> };
  selectedServices?: {
    value?: string | null;
    targetItems?: (FeatureCardItemFields | null)[] | null;
  } | null;
  children: {
    results: FeatureCardItemFields[];
  };
}

interface FeatureCardsGridFields {
  data: {
    datasource: FeatureCardsGridDatasource;
  };
}

type FeatureCardsGridProps = ComponentProps & {
  fields: FeatureCardsGridFields;
};

const FeatureCardsGridDefaultComponent = (): JSX.Element => (
  <div className="component feature-cards-grid">
    <div className="component-content">
      <span className="is-empty-hint">FeatureCardsGrid</span>
    </div>
  </div>
);

const SectionHeader = ({
  datasource,
  isEditing,
}: {
  datasource: FeatureCardsGridDatasource;
  isEditing?: boolean;
}) =>
  hasText(datasource.title?.jsonValue?.value) ||
  isEditing ||
  hasRichText(datasource.description?.jsonValue?.value) ? (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {(hasText(datasource.title?.jsonValue?.value) || isEditing) && (
        <Text
          field={datasource.title?.jsonValue}
          tag="h2"
          className="text-3xl font-bold tracking-tight sm:text-4xl font-heading"
          style={{ color: 'var(--brand-fg, #111111)' }}
        />
      )}
      {(hasRichText(datasource.description?.jsonValue?.value) || isEditing) && (
        <ContentSdkRichText
          field={datasource.description?.jsonValue}
          className="mt-4 text-lg opacity-70 font-body"
          style={{ color: 'var(--brand-fg, #111111)' }}
        />
      )}
    </div>
  ) : null;

/* ────────────────────────────────────────────
   Default — 3-column grid, icon top
   ──────────────────────────────────────────── */
export const Default = ({ fields, params, page }: FeatureCardsGridProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  const datasource = fields?.data?.datasource;
  if (!datasource) return <FeatureCardsGridDefaultComponent />;
  const cards = getFeatureCards(datasource);

  return (
    <div className={cn('component feature-cards-grid', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-16 md:py-24"
        style={{ backgroundColor: 'var(--brand-bg, #ffffff)' }}
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeader datasource={datasource} isEditing={isEditing} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <div
                key={card.id}
                className="flex flex-col p-6 rounded-[var(--brand-card-radius,0.75rem)]"
                style={{
                  backgroundColor: 'var(--brand-bg, #ffffff)',
                  border: '1px solid var(--brand-border, #e5e7eb)',
                }}
              >
                {(card.cardImage?.jsonValue?.value?.src || isEditing) && (
                  <div className="mb-4 h-12 w-12 overflow-hidden">
                    <ContentSdkImage
                      field={card.cardImage?.jsonValue}
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
                {(hasText(card.cardTitle?.jsonValue?.value) || isEditing) && (
                  <Text
                    field={card.cardTitle?.jsonValue}
                    tag="h3"
                    className="text-lg font-semibold font-heading"
                    style={{ color: 'var(--brand-fg, #111111)' }}
                  />
                )}
                {(hasRichText(card.cardDescription?.jsonValue?.value) || isEditing) && (
                  <ContentSdkRichText
                    field={card.cardDescription?.jsonValue}
                    className="mt-2 flex-1 text-sm opacity-70 font-body"
                    style={{ color: 'var(--brand-fg, #111111)' }}
                  />
                )}
                {(card.cardLink?.jsonValue?.value?.href || isEditing) && (
                  <ContentSdkLink
                    field={card.cardLink?.jsonValue}
                    className="mt-4 inline-flex text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                    style={{ color: 'var(--brand-primary)' }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ────────────────────────────────────────────
   TwoColumn — 2 wider cards
   ──────────────────────────────────────────── */
export const TwoColumn = ({ fields, params, page }: FeatureCardsGridProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  const datasource = fields?.data?.datasource;
  if (!datasource) return <FeatureCardsGridDefaultComponent />;
  const cards = getFeatureCards(datasource);

  return (
    <div className={cn('component feature-cards-grid', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-16 md:py-24"
        style={{ backgroundColor: 'var(--brand-bg, #ffffff)' }}
      >
        <div className="mx-auto max-w-5xl">
          <SectionHeader datasource={datasource} isEditing={isEditing} />
          <div className="grid gap-8 md:grid-cols-2">
            {cards.map((card) => (
              <div
                key={card.id}
                className="flex flex-col p-8 rounded-[var(--brand-card-radius,0.75rem)]"
                style={{
                  backgroundColor: 'var(--brand-bg, #ffffff)',
                  border: '1px solid var(--brand-border, #e5e7eb)',
                }}
              >
                {(card.cardImage?.jsonValue?.value?.src || isEditing) && (
                  <div className="mb-5 h-14 w-14 overflow-hidden">
                    <ContentSdkImage
                      field={card.cardImage?.jsonValue}
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
                {(hasText(card.cardTitle?.jsonValue?.value) || isEditing) && (
                  <Text
                    field={card.cardTitle?.jsonValue}
                    tag="h3"
                    className="text-xl font-semibold font-heading"
                    style={{ color: 'var(--brand-fg, #111111)' }}
                  />
                )}
                {(hasRichText(card.cardDescription?.jsonValue?.value) || isEditing) && (
                  <ContentSdkRichText
                    field={card.cardDescription?.jsonValue}
                    className="mt-3 flex-1 text-base opacity-70 font-body"
                    style={{ color: 'var(--brand-fg, #111111)' }}
                  />
                )}
                {(card.cardLink?.jsonValue?.value?.href || isEditing) && (
                  <ContentSdkLink
                    field={card.cardLink?.jsonValue}
                    className="mt-5 inline-flex text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                    style={{ color: 'var(--brand-primary)' }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ────────────────────────────────────────────
   WithImages — larger images at top of each card
   ──────────────────────────────────────────── */
export const WithImages = ({ fields, params, page }: FeatureCardsGridProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  const datasource = fields?.data?.datasource;
  if (!datasource) return <FeatureCardsGridDefaultComponent />;
  const cards = getFeatureCards(datasource);

  return (
    <div className={cn('component feature-cards-grid', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-16 md:py-24"
        style={{ backgroundColor: 'var(--brand-bg, #ffffff)' }}
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeader datasource={datasource} isEditing={isEditing} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <div
                key={card.id}
                className="flex flex-col overflow-hidden rounded-[var(--brand-card-radius,0.75rem)]"
                style={{
                  backgroundColor: 'var(--brand-bg, #ffffff)',
                  border: '1px solid var(--brand-border, #e5e7eb)',
                }}
              >
                {(card.cardImage?.jsonValue?.value?.src || isEditing) && (
                  <ContentSdkImage
                    field={card.cardImage?.jsonValue}
                    className="h-48 w-full object-cover"
                  />
                )}
                {(hasText(card.cardTitle?.jsonValue?.value) ||
                  isEditing ||
                  hasRichText(card.cardDescription?.jsonValue?.value) ||
                  card.cardLink?.jsonValue?.value?.href) && (
                  <div className="flex flex-1 flex-col p-6">
                    {(hasText(card.cardTitle?.jsonValue?.value) || isEditing) && (
                      <Text
                        field={card.cardTitle?.jsonValue}
                        tag="h3"
                        className="text-lg font-semibold font-heading"
                        style={{ color: 'var(--brand-fg, #111111)' }}
                      />
                    )}
                    {(hasRichText(card.cardDescription?.jsonValue?.value) || isEditing) && (
                      <ContentSdkRichText
                        field={card.cardDescription?.jsonValue}
                        className="mt-2 flex-1 text-sm opacity-70 font-body"
                        style={{ color: 'var(--brand-fg, #111111)' }}
                      />
                    )}
                    {(card.cardLink?.jsonValue?.value?.href || isEditing) && (
                      <ContentSdkLink
                        field={card.cardLink?.jsonValue}
                        className="mt-4 inline-flex text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                        style={{ color: 'var(--brand-primary)' }}
                      />
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ────────────────────────────────────────────
   Carousel — horizontal scrolling cards with dots + arrows
   ──────────────────────────────────────────── */
export const Carousel = ({ fields, params, page }: FeatureCardsGridProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  const datasource = fields?.data?.datasource;
  const cards = getFeatureCards(datasource);

  // How many cards visible at once per breakpoint
  const VISIBLE = { sm: 1, md: 2, lg: 4 };
  const [pageIndex, setPageIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(VISIBLE.lg);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setVisibleCount(w < 640 ? VISIBLE.sm : w < 1024 ? VISIBLE.md : VISIBLE.lg);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const totalPages = Math.max(1, Math.ceil(cards.length / visibleCount));
  const clampedPage = Math.min(pageIndex, totalPages - 1);

  const goTo = useCallback(
    (idx: number) => setPageIndex(((idx % totalPages) + totalPages) % totalPages),
    [totalPages],
  );

  if (!datasource) return <FeatureCardsGridDefaultComponent />;

  return (
    <div className={cn('component feature-cards-grid', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-16 md:py-24"
        style={{ backgroundColor: 'var(--brand-bg, #ffffff)' }}
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeader datasource={datasource} isEditing={isEditing} />

          {/* Carousel track */}
          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${clampedPage * 100}%)` }}
              >
                {/* Render all cards in a single row; each card takes 1/visibleCount width */}
                {cards.map((card) => (
                  <div
                    key={card.id}
                    className="flex-shrink-0 px-3"
                    style={{ width: `${100 / visibleCount}%` }}
                  >
                    <div className="group relative flex flex-col overflow-hidden rounded-[var(--brand-card-radius,0.75rem)] h-full">
                      {/* Card image — tall portrait ratio */}
                      {(card.cardImage?.jsonValue?.value?.src || isEditing) && (
                        <div className="relative aspect-[3/4] overflow-hidden">
                          <ContentSdkImage
                            field={card.cardImage?.jsonValue}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {/* Bottom gradient for text readability */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                          {/* Overlay content */}
                          {(hasText(card.cardTitle?.jsonValue?.value) ||
                            isEditing ||
                            card.cardLink?.jsonValue?.value?.href) && (
                            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                              {(hasText(card.cardTitle?.jsonValue?.value) || isEditing) && (
                                <Text
                                  field={card.cardTitle?.jsonValue}
                                  tag="h3"
                                  className="text-lg font-bold tracking-tight font-heading uppercase"
                                />
                              )}
                              {(card.cardLink?.jsonValue?.value?.href || isEditing) && (
                                <ContentSdkLink
                                  field={card.cardLink?.jsonValue}
                                  className="mt-3 inline-flex items-center justify-center rounded-[var(--brand-button-radius,0.375rem)] border border-white px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-black"
                                />
                              )}
                            </div>
                          )}
                        </div>
                      )}
                      {/* Fallback: show title + description below if no image */}
                      {!card.cardImage?.jsonValue?.value?.src && !isEditing && (
                        <div className="flex flex-1 flex-col p-6">
                          {(hasText(card.cardTitle?.jsonValue?.value) || isEditing) && (
                            <Text
                              field={card.cardTitle?.jsonValue}
                              tag="h3"
                              className="text-lg font-semibold font-heading"
                              style={{ color: 'var(--brand-fg, #111111)' }}
                            />
                          )}
                          {(hasRichText(card.cardDescription?.jsonValue?.value) || isEditing) && (
                            <ContentSdkRichText
                              field={card.cardDescription?.jsonValue}
                              className="mt-2 flex-1 text-sm opacity-70"
                              style={{ color: 'var(--brand-fg, #111111)' }}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prev / Next arrows */}
            {totalPages > 1 && !isEditing && (
              <>
                <button
                  type="button"
                  onClick={() => goTo(clampedPage - 1)}
                  className="absolute -left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-md transition hover:bg-white"
                  style={{ color: 'var(--brand-fg, #111)' }}
                  aria-label="Previous cards"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="15 6 9 12 15 18" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => goTo(clampedPage + 1)}
                  className="absolute -right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-md transition hover:bg-white"
                  style={{ color: 'var(--brand-fg, #111)' }}
                  aria-label="Next cards"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="9 6 15 12 9 18" />
                  </svg>
                </button>
              </>
            )}
          </div>

          {/* Dot indicators */}
          {totalPages > 1 && (
            <div className="mt-6 flex justify-start gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  className={cn(
                    'h-2.5 w-2.5 rounded-full transition-all',
                    i === clampedPage ? 'scale-110' : 'opacity-40 hover:opacity-70',
                  )}
                  style={{
                    backgroundColor:
                      i === clampedPage ? 'var(--brand-fg, #111)' : 'var(--brand-fg, #111)',
                  }}
                  aria-label={`Go to page ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

/* Var Group long thin arrow used after text links and on tiles */
const LongArrow = ({ className }: { className?: string }) => (
  <svg
    width="28"
    height="10"
    viewBox="0 0 28 10"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    className={cn('shrink-0 transition-transform group-hover:translate-x-1', className)}
    aria-hidden="true"
  >
    <path d="M0 9h26L19 2" />
  </svg>
);

/** Native disclosures keep capability details keyboard-accessible without a modal.
 * The final row overlaps the following photo band; editing removes that overlap.
 */
export const VarGroupCapabilities = ({
  fields,
  params,
  page,
}: FeatureCardsGridProps): JSX.Element => {
  const datasource = fields?.data?.datasource;
  if (!datasource) return <FeatureCardsGridDefaultComponent />;
  const isEditing = page?.mode?.isEditing;
  const cards = getFeatureCards(datasource);
  return (
    <section
      className={cn(
        'component feature-cards-grid relative z-10 scroll-mt-24 px-6 md:px-16',
        !isEditing && cards.length > 0 && '-mb-40',
        params.styles,
      )}
      id={
        params.RenderingIdentifier ||
        (params.DynamicPlaceholderId
          ? `service-capabilities-${params.DynamicPlaceholderId}`
          : undefined)
      }
    >
      <div className="mx-auto max-w-[1600px]">
        <SectionHeader datasource={datasource} isEditing={isEditing} />
        <div className="grid md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <Card
              key={card.id}
              className={cn(
                'self-start gap-0 rounded-none border border-slate-400 bg-white p-0 text-[var(--brand-fg,#141414)] shadow-none',
                index === 1 && 'lg:col-start-3',
                index === 3 && 'lg:col-start-2',
              )}
            >
              <details className="group" open={isEditing || undefined}>
                <summary
                  className="relative min-h-40 cursor-pointer list-none p-5 pb-12 text-base leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--brand-primary)] [&::-webkit-details-marker]:hidden"
                  onClick={(event) => {
                    if (isEditing) event.preventDefault();
                  }}
                >
                  <Text field={card.cardTitle?.jsonValue} tag="span" />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    className="absolute bottom-5 right-5 h-6 w-6 text-[var(--brand-primary)] transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  >
                    <path d="M12 3v18M3 12h18" />
                  </svg>
                </summary>
                <CardContent className="space-y-4 px-5 pb-6 text-sm leading-relaxed">
                  {(hasRichText(card.cardDescription?.jsonValue?.value) || isEditing) && (
                    <ContentSdkRichText
                      field={card.cardDescription?.jsonValue}
                      className="[&_a]:underline [&_p+p]:mt-3"
                    />
                  )}
                  {(card.cardImage?.jsonValue?.value?.src || isEditing) && (
                    <ContentSdkImage field={card.cardImage?.jsonValue} className="h-auto w-full" />
                  )}
                  {(card.cardLink?.jsonValue?.value?.href || isEditing) && (
                    <ContentSdkLink
                      field={card.cardLink?.jsonValue}
                      className="text-[var(--brand-primary)] underline underline-offset-4"
                    />
                  )}
                </CardContent>
              </details>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Spain-specific variants reuse the existing card fields and ComponentQuery. */
const SpainHeading = ({
  datasource,
  isEditing,
}: {
  datasource: FeatureCardsGridDatasource;
  isEditing?: boolean;
}) =>
  hasText(datasource.title?.jsonValue?.value) ||
  hasRichText(datasource.description?.jsonValue?.value) ||
  isEditing ? (
    <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      {(hasText(datasource.title?.jsonValue?.value) || isEditing) && (
        <Text
          field={datasource.title?.jsonValue}
          tag="h2"
          className="max-w-lg text-2xl font-normal leading-snug font-heading"
        />
      )}
      {(hasRichText(datasource.description?.jsonValue?.value) || isEditing) && (
        <ContentSdkRichText
          field={datasource.description?.jsonValue}
          className="text-sm font-semibold font-body [&_a]:text-[var(--brand-primary)] [&_a]:after:ml-4 [&_a]:after:content-['⟶']"
        />
      )}
    </div>
  ) : null;

const SpainCardLink = ({
  card,
  isEditing,
}: {
  card: FeatureCardItemFields;
  isEditing?: boolean;
}) =>
  card.cardLink?.jsonValue?.value?.href || isEditing ? (
    <ContentSdkLink
      field={card.cardLink?.jsonValue}
      className="group absolute bottom-0 right-0 flex h-14 w-14 items-center justify-center bg-[var(--brand-primary)] text-[var(--brand-primary-foreground,#fff)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span className="sr-only">{card.cardLink?.jsonValue?.value?.text}</span>
      <LongArrow className="w-5" />
    </ContentSdkLink>
  ) : null;

const IntranetCards = ({
  fields,
  params,
  page,
  news = false,
}: FeatureCardsGridProps & { news?: boolean }): JSX.Element => {
  const datasource = fields?.data?.datasource;
  if (!datasource) return <FeatureCardsGridDefaultComponent />;
  const isEditing = page?.mode?.isEditing;
  const cards = getFeatureCards(datasource);
  return (
    <section
      className={cn('component feature-cards-grid bg-slate-50', params.styles)}
      id={intranetSectionId(params)}
    >
      <div className={intranetSection}>
        {(hasText(datasource.title?.jsonValue?.value) || isEditing) && (
          <Text
            field={datasource.title?.jsonValue}
            tag="h2"
            className="text-2xl font-semibold font-heading"
          />
        )}
        {(hasRichText(datasource.description?.jsonValue?.value) || isEditing) && (
          <ContentSdkRichText
            field={datasource.description?.jsonValue}
            className="mt-2 text-sm leading-relaxed text-slate-600 [&_a]:underline"
          />
        )}
        <div
          className={cn(
            'mt-5 grid gap-4 sm:grid-cols-2',
            news ? 'xl:grid-cols-4' : 'lg:grid-cols-3 xl:grid-cols-4',
          )}
        >
          {cards.map((card) => (
            <Card
              key={card.id}
              className="gap-0 overflow-hidden rounded-none border-slate-200 bg-white py-0 shadow-none"
            >
              {(news || isEditing) && (card.cardImage?.jsonValue?.value?.src || isEditing) && (
                <ContentSdkImage
                  field={card.cardImage?.jsonValue}
                  className="aspect-[16/9] w-full object-cover"
                />
              )}
              <CardContent className="flex flex-1 flex-col p-5">
                {(hasText(card.cardTitle?.jsonValue?.value) || isEditing) && (
                  <Text
                    field={card.cardTitle?.jsonValue}
                    tag="h3"
                    className="text-base font-semibold leading-snug font-heading"
                  />
                )}
                {(hasRichText(card.cardDescription?.jsonValue?.value) || isEditing) && (
                  <ContentSdkRichText
                    field={card.cardDescription?.jsonValue}
                    className="mt-2 text-sm leading-relaxed text-slate-600"
                  />
                )}
                {(card.cardLink?.jsonValue?.value?.href || isEditing) && (
                  <ContentSdkLink
                    field={card.cardLink?.jsonValue}
                    aria-label={
                      [card.cardLink?.jsonValue?.value?.text, card.cardTitle?.jsonValue?.value]
                        .filter(Boolean)
                        .join(': ') || undefined
                    }
                    className={cn(intranetLink, 'mt-auto pt-3')}
                  />
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export const IntranetQuickLinks = (props: FeatureCardsGridProps): JSX.Element => (
  <IntranetCards {...props} />
);
export const IntranetNews = (props: FeatureCardsGridProps): JSX.Element => (
  <IntranetCards {...props} news />
);

export const VarGroupCases = ({ fields, params, page }: FeatureCardsGridProps): JSX.Element => {
  const datasource = fields?.data?.datasource;
  const isEditing = page?.mode?.isEditing;
  if (!datasource) return <FeatureCardsGridDefaultComponent />;

  return (
    <div
      className={cn('component feature-cards-grid', params.styles)}
      id={params.RenderingIdentifier}
    >
      <section className="bg-[var(--brand-bg,#fff)] px-6 py-20 text-[var(--brand-fg,#141414)] md:px-16">
        <div className="mx-auto max-w-[1600px]">
          <SpainHeading datasource={datasource} isEditing={isEditing} />
          <div className="grid gap-2 md:grid-cols-[5fr_7fr]">
            {getFeatureCards(datasource).map((card) => {
              const hasImage = !!card.cardImage?.jsonValue?.value?.src;
              return (
                <article
                  key={card.id}
                  className={cn(
                    'relative flex min-h-[480px] flex-col overflow-hidden bg-[var(--brand-muted,#f2f2f2)] p-7 pb-20 md:min-h-[500px]',
                    hasImage && 'text-white',
                  )}
                >
                  {(hasImage || isEditing) && (
                    <div className="absolute inset-0">
                      <ContentSdkImage
                        field={card.cardImage?.jsonValue}
                        className="h-full w-full object-cover"
                      />
                      {hasImage && (
                        <div className="pointer-events-none absolute inset-0 bg-blue-950/55" />
                      )}
                    </div>
                  )}
                  <div className="relative mt-auto">
                    {(hasText(card.cardTitle?.jsonValue?.value) || isEditing) && (
                      <Text
                        field={card.cardTitle?.jsonValue}
                        tag="h3"
                        className="text-xl font-normal leading-snug font-heading"
                      />
                    )}
                    {(hasRichText(card.cardDescription?.jsonValue?.value) || isEditing) && (
                      <ContentSdkRichText
                        field={card.cardDescription?.jsonValue}
                        className="mt-4 max-w-md text-sm leading-relaxed font-body [&_p+p]:mt-3 [&_small]:text-xs [&_small]:uppercase"
                      />
                    )}
                  </div>
                  <SpainCardLink card={card} isEditing={isEditing} />
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export const VarGroupNews = ({ fields, params, page }: FeatureCardsGridProps): JSX.Element => {
  const datasource = fields?.data?.datasource;
  const isEditing = page?.mode?.isEditing;
  if (!datasource) return <FeatureCardsGridDefaultComponent />;
  const placements = [
    'lg:col-start-1 lg:row-start-1',
    'lg:col-start-1 lg:row-start-2',
    'lg:col-span-2 lg:col-start-2 lg:row-span-2 lg:row-start-1',
    'lg:col-start-4 lg:row-start-1',
  ];

  return (
    <div
      className={cn('component feature-cards-grid', params.styles)}
      id={params.RenderingIdentifier}
    >
      <section className="bg-[var(--brand-bg,#fff)] px-6 pb-20 pt-8 text-[var(--brand-fg,#141414)] md:px-16">
        <div className="mx-auto max-w-[1600px]">
          <SpainHeading datasource={datasource} isEditing={isEditing} />
          <div className="grid gap-px bg-[var(--brand-border,#c8c8c8)] p-px md:grid-cols-2 lg:grid-cols-4">
            {getFeatureCards(datasource).map((card, i) => {
              const hasImage = !!card.cardImage?.jsonValue?.value?.src;
              return (
                <article
                  key={card.id}
                  className={cn(
                    'relative grid min-h-[210px] bg-[var(--brand-bg,#fff)]',
                    placements[i],
                    hasImage && 'md:grid-cols-2',
                  )}
                >
                  {(hasImage || isEditing) && (
                    <div className={cn('min-h-32', !hasImage && 'md:col-span-2')}>
                      <ContentSdkImage
                        field={card.cardImage?.jsonValue}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-col p-5 pb-16">
                    {(hasRichText(card.cardDescription?.jsonValue?.value) || isEditing) && (
                      <ContentSdkRichText
                        field={card.cardDescription?.jsonValue}
                        className="mb-4 text-xs uppercase text-[var(--brand-primary)] font-body"
                      />
                    )}
                    {(hasText(card.cardTitle?.jsonValue?.value) || isEditing) && (
                      <Text
                        field={card.cardTitle?.jsonValue}
                        tag="h3"
                        className={cn(
                          'text-xl font-normal leading-snug font-heading',
                          hasImage && 'my-auto',
                        )}
                      />
                    )}
                    <SpainCardLink card={card} isEditing={isEditing} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

/* Staggered 2-column placement (12-col grid) for the case-history cards */
const CASE_LAYOUT = [
  'md:col-span-5',
  'md:col-span-6 md:col-start-7',
  'md:col-span-6',
  'md:col-span-5 md:col-start-8',
];

/* ────────────────────────────────────────────
   VarGroup variant — two layouts chosen from the content:
   • cards without images → square bordered service tiles (4 columns), title
     top-left, blue arrow bottom-right, whole tile clickable; pulled up to
     overlap the dark statement band above (vargroup.com services grid).
   • cards with images → centred heading + link, staggered two-column case
     cards with wide images, bold title, grey text, micro tag, "Read more →".
   ──────────────────────────────────────────── */
export const VarGroup = ({ fields, params, page }: FeatureCardsGridProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  const datasource = fields?.data?.datasource;
  if (!datasource) return <FeatureCardsGridDefaultComponent />;
  const cards = getFeatureCards(datasource);
  const withImages = cards.some((card) => card.cardImage?.jsonValue?.value?.src);
  const hasHeader =
    hasText(datasource.title?.jsonValue?.value) ||
    hasRichText(datasource.description?.jsonValue?.value) ||
    isEditing;

  const header = hasHeader ? (
    <div className="mx-auto mb-16 max-w-[560px] text-center">
      {(hasText(datasource.title?.jsonValue?.value) || isEditing) && (
        <Text
          field={datasource.title?.jsonValue}
          tag="h2"
          className="text-2xl font-normal leading-snug font-heading md:text-[28px]"
        />
      )}
      {(hasRichText(datasource.description?.jsonValue?.value) || isEditing) && (
        <ContentSdkRichText
          field={datasource.description?.jsonValue}
          className="mt-8 text-sm font-body [&_a]:inline-flex [&_a]:items-center [&_a]:gap-3 [&_a]:font-semibold [&_a]:text-[var(--brand-primary)] [&_a]:no-underline [&_a]:after:content-['⟶']"
        />
      )}
    </div>
  ) : null;

  if (!withImages) {
    return (
      <div className={cn('component feature-cards-grid', styles)} id={RenderingIdentifier}>
        <section
          className="relative z-10 w-full px-6 pb-20 md:px-16 md:pb-28"
          style={{ color: 'var(--brand-fg, #141414)' }}
        >
          <div className={cn('mx-auto max-w-[1600px]', !hasHeader && '-mt-40 md:-mt-44')}>
            {hasHeader && <div className="pt-20">{header}</div>}
            <div
              className="grid grid-cols-1 border-l border-t sm:grid-cols-2 lg:grid-cols-4"
              style={{ borderColor: 'var(--brand-border, #c8c8c8)' }}
            >
              {cards.map((card) => {
                const href = card.cardLink?.jsonValue?.value?.href;
                const body = (
                  <>
                    {(hasText(card.cardTitle?.jsonValue?.value) || isEditing) && (
                      <Text
                        field={card.cardTitle?.jsonValue}
                        tag="h3"
                        className="text-base font-normal font-heading"
                      />
                    )}
                    {(hasRichText(card.cardDescription?.jsonValue?.value) || isEditing) && (
                      <ContentSdkRichText
                        field={card.cardDescription?.jsonValue}
                        className="mt-2 text-sm font-body opacity-70"
                      />
                    )}
                    <LongArrow className="mt-auto self-end text-[var(--brand-primary)]" />
                  </>
                );
                const tileClass =
                  'group flex min-h-[170px] flex-col border-b border-r bg-[var(--brand-bg,#ffffff)] p-6 transition-colors hover:bg-[var(--brand-muted,#f4f4f4)]';
                return href || isEditing ? (
                  <ContentSdkLink
                    key={card.id}
                    field={card.cardLink?.jsonValue}
                    className={tileClass}
                    style={{ borderColor: 'var(--brand-border, #c8c8c8)' }}
                  >
                    {body}
                  </ContentSdkLink>
                ) : (
                  <div
                    key={card.id}
                    className={tileClass}
                    style={{ borderColor: 'var(--brand-border, #c8c8c8)' }}
                  >
                    {body}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className={cn('component feature-cards-grid', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-6 py-20 md:px-16 md:py-28"
        style={{
          backgroundColor: 'var(--brand-bg, #ffffff)',
          color: 'var(--brand-fg, #141414)',
        }}
      >
        <div className="mx-auto max-w-[1600px]">
          {header}
          <div className="grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-12">
            {cards.map((card, i) => (
              <article key={card.id} className={cn('flex flex-col', CASE_LAYOUT[i % 4])}>
                {(card.cardImage?.jsonValue?.value?.src || isEditing) && (
                  <div className="aspect-[2/1] overflow-hidden">
                    <ContentSdkImage
                      field={card.cardImage?.jsonValue}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                )}
                {(hasText(card.cardTitle?.jsonValue?.value) ||
                  isEditing ||
                  hasRichText(card.cardDescription?.jsonValue?.value) ||
                  card.cardLink?.jsonValue?.value?.href) && (
                  <div className="flex flex-1 flex-col px-4 pt-5">
                    {(hasText(card.cardTitle?.jsonValue?.value) || isEditing) && (
                      <Text
                        field={card.cardTitle?.jsonValue}
                        tag="h3"
                        className="text-base font-semibold font-heading"
                      />
                    )}
                    {(hasRichText(card.cardDescription?.jsonValue?.value) || isEditing) && (
                      <ContentSdkRichText
                        field={card.cardDescription?.jsonValue}
                        className="mt-1 text-[15px] leading-relaxed font-body text-[var(--brand-muted-foreground,#6b6b6b)] [&_p+p]:mt-2 [&_small]:text-[10px] [&_small]:font-semibold [&_small]:uppercase [&_small]:tracking-wider [&_small]:text-[var(--brand-fg,#141414)]"
                      />
                    )}
                    {(card.cardLink?.jsonValue?.value?.href || isEditing) && (
                      <span className="group mt-5 inline-flex items-center gap-3 self-end text-sm font-semibold text-[var(--brand-primary)] font-body">
                        <ContentSdkLink
                          field={card.cardLink?.jsonValue}
                          className="hover:opacity-80"
                        />
                        <LongArrow />
                      </span>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
