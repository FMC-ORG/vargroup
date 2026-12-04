'use client';

import React, { JSX, useState, useEffect, useCallback } from 'react';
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
import { SmartMedia } from '@/components/uiim/media/SmartMedia';

interface HeroBannerCarouselSlideFields {
  id: string;
  slideTitle: { jsonValue: Field<string> };
  slideSubtitle: { jsonValue: Field<string> };
  slideImage: { jsonValue: ImageField };
  primaryLink: { jsonValue: LinkField };
  secondaryLink: { jsonValue: LinkField };
}

interface HeroBannerCarouselDatasource {
  title: { jsonValue: Field<string> };
  children: {
    results: HeroBannerCarouselSlideFields[];
  };
}

interface HeroBannerCarouselFields {
  data: {
    datasource: HeroBannerCarouselDatasource;
  };
}

type HeroBannerCarouselProps = ComponentProps & {
  fields: HeroBannerCarouselFields;
};

const HeroBannerCarouselDefaultComponent = (): JSX.Element => (
  <div className="component hero-banner-carousel">
    <div className="component-content">
      <span className="is-empty-hint">HeroBannerCarousel</span>
    </div>
  </div>
);

const PrimaryButton = ({ field, isEditing }: { field: LinkField; isEditing?: boolean }) => {
  if (!field?.value?.href && !isEditing) return null;
  return (
    <ContentSdkLink
      field={field}
      className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90 rounded-[var(--brand-button-radius,0.375rem)]"
      style={{
        backgroundColor: 'var(--brand-primary)',
        color: 'var(--brand-primary-foreground)',
      }}
    />
  );
};

const SecondaryButton = ({ field, isEditing }: { field: LinkField; isEditing?: boolean }) => {
  if (!field?.value?.href && !isEditing) return null;
  return (
    <ContentSdkLink
      field={field}
      className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold border border-current bg-transparent transition-opacity hover:opacity-70 rounded-[var(--brand-button-radius,0.375rem)]"
    />
  );
};

/* ────────────────────────────────────────────
   Default — full-width slides with dot indicators
   ──────────────────────────────────────────── */
export const Default = ({ fields, params, page }: HeroBannerCarouselProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  const datasource = fields?.data?.datasource;
  const slides = datasource?.children?.results || [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (slides.length === 0) return;
      setActiveIndex(((index % slides.length) + slides.length) % slides.length);
    },
    [slides.length],
  );

  useEffect(() => {
    if (isPaused || isEditing || slides.length <= 1) return;
    const timer = setInterval(() => goTo(activeIndex + 1), 5000);
    return () => clearInterval(timer);
  }, [activeIndex, isPaused, isEditing, slides.length, goTo]);

  if (!datasource || slides.length === 0) return <HeroBannerCarouselDefaultComponent />;

  const ariaLabel = datasource.title?.jsonValue?.value || 'Hero carousel';

  return (
    <div className={cn('component hero-banner-carousel', styles)} id={RenderingIdentifier}>
      <section
        className="relative w-full overflow-hidden"
        aria-label={ariaLabel}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Slides */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="relative flex min-h-[80vh] w-full flex-shrink-0 items-center justify-center overflow-hidden"
            >
              {/* Background image */}
              {(slide.slideImage?.jsonValue?.value?.src || isEditing) && (
                <div className="absolute inset-0">
                  <SmartMedia
                    field={slide.slideImage?.jsonValue}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
              )}
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/50" />
              {/* Content */}
              <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center text-white">
                <div className="space-y-6">
                  {(hasText(slide.slideTitle?.jsonValue?.value) || isEditing) && (
                    <Text
                      field={slide.slideTitle?.jsonValue}
                      tag="h2"
                      className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-heading"
                    />
                  )}
                  {(hasRichText(slide.slideSubtitle?.jsonValue?.value) || isEditing) && (
                    <ContentSdkRichText
                      field={slide.slideSubtitle?.jsonValue}
                      className="mx-auto max-w-2xl text-lg opacity-90"
                    />
                  )}
                  <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                    <PrimaryButton field={slide.primaryLink?.jsonValue} isEditing={isEditing} />
                    <SecondaryButton field={slide.secondaryLink?.jsonValue} isEditing={isEditing} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Prev / Next arrows */}
        {slides.length > 1 && !isEditing && (
          <>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-3 text-white backdrop-blur-sm transition hover:bg-black/60"
              aria-label="Previous slide"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-3 text-white backdrop-blur-sm transition hover:bg-black/60"
              aria-label="Next slide"
            >
              <svg
                width="20"
                height="20"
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

        {/* Dot indicators */}
        {slides.length > 1 && (
          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(i)}
                className={cn(
                  'h-3 w-3 rounded-full transition-all',
                  i === activeIndex ? 'scale-110 bg-white' : 'bg-white/50 hover:bg-white/75',
                )}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

/* ────────────────────────────────────────────
   WithThumbnails — thumbnail strip below main slide
   ──────────────────────────────────────────── */
export const WithThumbnails = ({ fields, params, page }: HeroBannerCarouselProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  const datasource = fields?.data?.datasource;
  const slides = datasource?.children?.results || [];

  const [activeIndex, setActiveIndex] = useState(0);

  if (!datasource || slides.length === 0) return <HeroBannerCarouselDefaultComponent />;

  const ariaLabel = datasource.title?.jsonValue?.value || 'Hero carousel';

  return (
    <div className={cn('component hero-banner-carousel', styles)} id={RenderingIdentifier}>
      <section className="w-full" aria-label={ariaLabel}>
        {/* Main slide */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="relative flex min-h-[70vh] w-full flex-shrink-0 items-center justify-center overflow-hidden"
              >
                {(slide.slideImage?.jsonValue?.value?.src || isEditing) && (
                  <div className="absolute inset-0">
                    <SmartMedia
                      field={slide.slideImage?.jsonValue}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center text-white">
                  <div className="space-y-6">
                    {(hasText(slide.slideTitle?.jsonValue?.value) || isEditing) && (
                      <Text
                        field={slide.slideTitle?.jsonValue}
                        tag="h2"
                        className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-heading"
                      />
                    )}
                    {(hasRichText(slide.slideSubtitle?.jsonValue?.value) || isEditing) && (
                      <ContentSdkRichText
                        field={slide.slideSubtitle?.jsonValue}
                        className="mx-auto max-w-2xl text-lg opacity-90"
                      />
                    )}
                    <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                      <PrimaryButton field={slide.primaryLink?.jsonValue} isEditing={isEditing} />
                      <SecondaryButton
                        field={slide.secondaryLink?.jsonValue}
                        isEditing={isEditing}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Thumbnail strip */}
        {slides.length > 1 && (
          <div
            className="flex justify-center gap-2 px-4 py-4"
            style={{ backgroundColor: 'var(--brand-header-bg, #1a1a2e)' }}
          >
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={cn(
                  'relative h-16 w-24 overflow-hidden rounded-md border-2 transition-all sm:h-20 sm:w-32',
                  i === activeIndex
                    ? 'border-white opacity-100'
                    : 'border-transparent opacity-60 hover:opacity-80',
                )}
                aria-label={`Go to slide ${i + 1}`}
              >
                {slide.slideImage?.jsonValue?.value?.src && (
                  <ContentSdkImage
                    field={slide.slideImage?.jsonValue}
                    className="h-full w-full object-cover"
                  />
                )}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

/* Var Group long thin arrow used after text links */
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

const ArrowTextLink = ({ field, isEditing }: { field: LinkField; isEditing?: boolean }) => {
  if (!field?.value?.href && !isEditing) return null;
  return (
    <span className="group inline-flex items-center gap-4 text-base font-semibold font-body">
      <ContentSdkLink field={field} className="hover:opacity-80" />
      <LongArrow />
    </span>
  );
};

/** Static employee briefing: all communications visible, without autoplay. */
export const Intranet = ({ fields, params, page }: HeroBannerCarouselProps): JSX.Element => {
  const datasource = fields?.data?.datasource;
  if (!datasource) return <HeroBannerCarouselDefaultComponent />;
  const isEditing = page?.mode?.isEditing;
  const slides = datasource.children?.results || [];
  return (
    <section
      className={cn('component hero-banner-carousel bg-slate-50', params.styles)}
      id={intranetSectionId(params)}
    >
      <div className={cn(intranetSection, 'pt-8')}>
        {(hasText(datasource.title?.jsonValue?.value) || isEditing) && (
          <Text
            field={datasource.title?.jsonValue}
            tag="h1"
            className="mb-6 text-3xl font-semibold tracking-tight font-heading sm:text-4xl"
          />
        )}
        <div className="grid gap-4 lg:grid-cols-3">
          {slides.map((slide, index) => (
            <article
              key={slide.id}
              className={cn(
                'grid overflow-hidden border border-slate-200 bg-white',
                index === 0 && 'lg:col-span-3',
                (slide.slideImage?.jsonValue?.value?.src || isEditing) &&
                  'sm:grid-cols-[minmax(0,1fr)_30%]',
              )}
            >
              <div
                className={cn(
                  'p-5',
                  index === 0 && 'border-l-4 border-[var(--brand-primary)] sm:p-8',
                )}
              >
                {(hasText(slide.slideTitle?.jsonValue?.value) || isEditing) && (
                  <Text
                    field={slide.slideTitle?.jsonValue}
                    tag="h2"
                    className={cn(
                      'font-semibold font-heading',
                      index === 0 ? 'text-2xl sm:text-3xl' : 'text-lg',
                    )}
                  />
                )}
                {(hasRichText(slide.slideSubtitle?.jsonValue?.value) || isEditing) && (
                  <ContentSdkRichText
                    field={slide.slideSubtitle?.jsonValue}
                    className="mt-3 text-sm leading-relaxed text-slate-600"
                  />
                )}
                <div className="mt-3 flex flex-wrap gap-x-5">
                  {(slide.primaryLink?.jsonValue?.value?.href || isEditing) && (
                    <ContentSdkLink field={slide.primaryLink?.jsonValue} className={intranetLink} />
                  )}
                  {(slide.secondaryLink?.jsonValue?.value?.href || isEditing) && (
                    <ContentSdkLink
                      field={slide.secondaryLink?.jsonValue}
                      className={intranetLink}
                    />
                  )}
                </div>
              </div>
              {(slide.slideImage?.jsonValue?.value?.src || isEditing) && (
                <ContentSdkImage
                  field={slide.slideImage?.jsonValue}
                  className={cn(
                    'h-40 w-full object-cover sm:h-full',
                    index === 0 ? 'max-h-72' : 'max-h-56',
                  )}
                />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ────────────────────────────────────────────
   VarGroup variant — full-bleed slides, left-aligned huge light headline,
   light subtitle, white text links with a long arrow, small dots, no arrows
   ──────────────────────────────────────────── */
export const VarGroup = ({ fields, params, page }: HeroBannerCarouselProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  const datasource = fields?.data?.datasource;
  const slides = datasource?.children?.results || [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (slides.length === 0) return;
      setActiveIndex(((index % slides.length) + slides.length) % slides.length);
    },
    [slides.length],
  );

  useEffect(() => {
    if (isPaused || isEditing || slides.length <= 1) return;
    const timer = setInterval(() => goTo(activeIndex + 1), 6000);
    return () => clearInterval(timer);
  }, [activeIndex, isPaused, isEditing, slides.length, goTo]);

  if (!datasource || slides.length === 0) return <HeroBannerCarouselDefaultComponent />;

  const ariaLabel = datasource.title?.jsonValue?.value || 'Hero carousel';

  return (
    <div className={cn('component hero-banner-carousel', styles)} id={RenderingIdentifier}>
      <section
        className="relative w-full overflow-hidden"
        aria-label={ariaLabel}
        style={{ backgroundColor: 'var(--brand-dark, #071324)' }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div
              key={slide.id}
              className="relative flex min-h-[640px] w-full flex-shrink-0 items-center overflow-hidden md:h-[calc(100vh-80px)] md:max-h-[820px]"
              aria-hidden={i !== activeIndex}
            >
              {(slide.slideImage?.jsonValue?.value?.src || isEditing) && (
                <div className="absolute inset-0">
                  <SmartMedia
                    field={slide.slideImage?.jsonValue}
                    fill
                    sizes="100vw"
                    priority={i === 0}
                    className="object-cover"
                  />
                </div>
              )}
              {/* Soft left-side shade keeps white copy readable on bright artwork */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/10 to-transparent" />
              <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 py-24 text-white md:px-16">
                <div className="max-w-[760px]">
                  {(hasText(slide.slideTitle?.jsonValue?.value) || isEditing) && (
                    <Text
                      field={slide.slideTitle?.jsonValue}
                      tag={i === 0 ? 'h1' : 'h2'}
                      className="text-5xl font-light leading-[1.05] tracking-[-0.01em] font-heading md:text-7xl lg:text-[100px]"
                    />
                  )}
                  {(hasRichText(slide.slideSubtitle?.jsonValue?.value) || isEditing) && (
                    <ContentSdkRichText
                      field={slide.slideSubtitle?.jsonValue}
                      className="mt-8 max-w-[720px] text-lg font-light leading-snug font-body md:text-2xl"
                    />
                  )}
                  {(slide.primaryLink?.jsonValue?.value?.href ||
                    slide.secondaryLink?.jsonValue?.value?.href ||
                    isEditing) && (
                    <div className="mt-14 flex flex-wrap items-center gap-10">
                      <ArrowTextLink field={slide.primaryLink?.jsonValue} isEditing={isEditing} />
                      <ArrowTextLink field={slide.secondaryLink?.jsonValue} isEditing={isEditing} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {slides.length > 1 && (
          <div className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 gap-3">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(i)}
                className={cn(
                  'h-2 w-2 rounded-full transition-all',
                  i === activeIndex ? 'bg-white' : 'bg-white/50 hover:bg-white/80',
                )}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === activeIndex}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
