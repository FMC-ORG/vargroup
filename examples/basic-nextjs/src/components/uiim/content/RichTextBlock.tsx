import React, { JSX } from 'react';
import { hasRichText, hasText } from '@/lib/field-utils';
import { Field, RichText as ContentSdkRichText, Text } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { cn } from '@/lib/utils';
import { intranetSection, intranetSectionId } from '@/lib/intranet-presentation';

interface RichTextBlockFields {
  Title: Field<string>;
  Body: Field<string>;
}

type RichTextBlockProps = ComponentProps & {
  fields: RichTextBlockFields;
};

const RichTextBlockDefaultComponent = (): JSX.Element => (
  <div className="component rich-text-block">
    <div className="component-content">
      <span className="is-empty-hint">RichTextBlock</span>
    </div>
  </div>
);

/* ────────────────────────────────────────────
   Default — left-aligned, full container width
   ──────────────────────────────────────────── */
export const Default = ({ fields, params, page }: RichTextBlockProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <RichTextBlockDefaultComponent />;

  return (
    <div className={cn('component rich-text-block', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-12 md:py-16"
        style={{ backgroundColor: 'var(--brand-bg, #ffffff)' }}
      >
        {(hasText(fields.Title?.value) || isEditing || hasRichText(fields.Body?.value)) && (
          <div className="mx-auto max-w-7xl">
            {(hasText(fields.Title?.value) || isEditing) && (
              <Text
                field={fields.Title}
                tag="h2"
                className="mb-6 text-2xl font-bold md:text-3xl font-heading"
                style={{ color: 'var(--brand-fg, #111111)' }}
              />
            )}
            {(hasRichText(fields.Body?.value) || isEditing) && (
              <ContentSdkRichText
                field={fields.Body}
                className="prose prose-neutral max-w-none font-body"
                style={{ color: 'var(--brand-fg, #111111)' }}
              />
            )}
          </div>
        )}
      </section>
    </div>
  );
};

/* ────────────────────────────────────────────
   Centered — centered text
   ──────────────────────────────────────────── */
export const Centered = ({ fields, params, page }: RichTextBlockProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <RichTextBlockDefaultComponent />;

  return (
    <div className={cn('component rich-text-block', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-12 md:py-16"
        style={{ backgroundColor: 'var(--brand-bg, #ffffff)' }}
      >
        {(hasText(fields.Title?.value) || isEditing || hasRichText(fields.Body?.value)) && (
          <div className="mx-auto max-w-3xl text-center">
            {(hasText(fields.Title?.value) || isEditing) && (
              <Text
                field={fields.Title}
                tag="h2"
                className="mb-6 text-2xl font-bold md:text-3xl font-heading"
                style={{ color: 'var(--brand-fg, #111111)' }}
              />
            )}
            {(hasRichText(fields.Body?.value) || isEditing) && (
              <ContentSdkRichText
                field={fields.Body}
                className="prose prose-neutral mx-auto max-w-none font-body"
                style={{ color: 'var(--brand-fg, #111111)' }}
              />
            )}
          </div>
        )}
      </section>
    </div>
  );
};

/* ────────────────────────────────────────────
   Narrow — constrained width for long-form readability
   ──────────────────────────────────────────── */
export const Narrow = ({ fields, params, page }: RichTextBlockProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <RichTextBlockDefaultComponent />;

  return (
    <div className={cn('component rich-text-block', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-12 md:py-16"
        style={{ backgroundColor: 'var(--brand-bg, #ffffff)' }}
      >
        {(hasText(fields.Title?.value) || isEditing || hasRichText(fields.Body?.value)) && (
          <div className="mx-auto max-w-2xl">
            {(hasText(fields.Title?.value) || isEditing) && (
              <Text
                field={fields.Title}
                tag="h2"
                className="mb-6 text-2xl font-bold md:text-3xl font-heading"
                style={{ color: 'var(--brand-fg, #111111)' }}
              />
            )}
            {(hasRichText(fields.Body?.value) || isEditing) && (
              <ContentSdkRichText
                field={fields.Body}
                className="prose prose-neutral max-w-none font-body"
                style={{ color: 'var(--brand-fg, #111111)' }}
              />
            )}
          </div>
        )}
      </section>
    </div>
  );
};

/** Quiet service introduction, distinct from the large Home statement. */
export const VarGroupServiceIntro = ({ fields, params, page }: RichTextBlockProps): JSX.Element => {
  if (!fields) return <RichTextBlockDefaultComponent />;
  const isEditing = page?.mode?.isEditing;
  return (
    <section
      className={cn(
        'component rich-text-block bg-[var(--brand-bg,#fff)] px-6 py-20 md:py-24',
        params.styles,
      )}
      id={params.RenderingIdentifier}
    >
      <div className="mx-auto max-w-[640px] text-center">
        {(hasText(fields.Title?.value) || isEditing) && (
          <Text
            field={fields.Title}
            tag="h2"
            className="text-2xl font-normal leading-snug font-heading md:text-[28px]"
          />
        )}
        {(hasRichText(fields.Body?.value) || isEditing) && (
          <ContentSdkRichText
            field={fields.Body}
            className="mt-5 text-base leading-relaxed [&_a]:text-[var(--brand-primary)] [&_a]:underline [&_p+p]:mt-4"
          />
        )}
      </div>
    </section>
  );
};

/** Repeated blue editorial rows: heading left, long-form copy right. */
export const VarGroupServiceBand = ({ fields, params, page }: RichTextBlockProps): JSX.Element => {
  if (!fields) return <RichTextBlockDefaultComponent />;
  const isEditing = page?.mode?.isEditing;
  return (
    <section
      className={cn(
        'component rich-text-block bg-[var(--brand-primary)] px-6 py-12 text-[var(--brand-primary-foreground,#fff)] md:px-16 md:py-14',
        params.styles,
      )}
      id={params.RenderingIdentifier}
    >
      <div className="mx-auto grid max-w-[1050px] gap-6 md:grid-cols-[1fr_2fr] md:gap-16">
        {(hasText(fields.Title?.value) || isEditing) && (
          <Text
            field={fields.Title}
            tag="h2"
            className="text-xl font-normal leading-snug font-heading md:text-2xl"
          />
        )}
        {(hasRichText(fields.Body?.value) || isEditing) && (
          <ContentSdkRichText
            field={fields.Body}
            className="text-base leading-relaxed [&_a]:underline [&_p+p]:mt-5"
          />
        )}
      </div>
    </section>
  );
};

/** A short, editable internal communication rather than a marketing statement. */
export const Intranet = ({ fields, params, page }: RichTextBlockProps): JSX.Element => {
  if (!fields) return <RichTextBlockDefaultComponent />;
  const isEditing = page?.mode?.isEditing;
  return (
    <section
      className={cn('component rich-text-block bg-slate-50', params.styles)}
      id={intranetSectionId(params)}
    >
      <div className={intranetSection}>
        <div className="border-l-4 border-[var(--brand-primary)] bg-white px-5 py-4">
          {(hasText(fields.Title?.value) || isEditing) && (
            <Text field={fields.Title} tag="h2" className="text-lg font-semibold font-heading" />
          )}
          {(hasRichText(fields.Body?.value) || isEditing) && (
            <ContentSdkRichText
              field={fields.Body}
              className="mt-2 text-sm leading-relaxed text-slate-600 [&_a]:underline"
            />
          )}
        </div>
      </div>
    </section>
  );
};

/* ────────────────────────────────────────────
   VarGroup variant — airy centred intro: large light headline,
   small body copy, inline links in brand blue with a trailing arrow
   ──────────────────────────────────────────── */
export const VarGroup = ({ fields, params, page }: RichTextBlockProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <RichTextBlockDefaultComponent />;

  return (
    <div className={cn('component rich-text-block', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-6 py-20 md:py-28"
        style={{
          backgroundColor: 'var(--brand-bg, #ffffff)',
          color: 'var(--brand-fg, #141414)',
        }}
      >
        {(hasText(fields.Title?.value) || isEditing || hasRichText(fields.Body?.value)) && (
          <div className="mx-auto max-w-[900px] text-center">
            {(hasText(fields.Title?.value) || isEditing) && (
              <Text
                field={fields.Title}
                tag="h2"
                className="mx-auto max-w-[760px] text-4xl font-light leading-[1.15] font-heading md:text-[56px]"
              />
            )}
            {(hasRichText(fields.Body?.value) || isEditing) && (
              <ContentSdkRichText
                field={fields.Body}
                className="mx-auto mt-8 max-w-[820px] text-[15px] leading-relaxed font-body [&_a]:inline-flex [&_a]:items-center [&_a]:gap-3 [&_a]:text-sm [&_a]:font-semibold [&_a]:text-[var(--brand-primary)] [&_a]:no-underline [&_a]:after:content-['⟶'] [&_p+p]:mt-6"
              />
            )}
          </div>
        )}
      </section>
    </div>
  );
};
