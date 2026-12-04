# Spain incremental content adaptation

## State: partial — code deployed, multisite verified; updated content/language delivery pending

Approved scope: `vargroup-spain-content.yaml`. Working branch: `vargroup-es-content`.
This is not a full demo-builder run. Use the `marketer` MCP connection only and
recheck `/sitecore/content/Environment Markers` before resuming (must be absent).

### Completed

- 13 selected images uploaded to Content Hub, approved, public-link identity and anonymous access verified. Includes a clean video frame at 2 seconds, not the overlaid page screenshot. Existing logo reused.
- 90 content/template/variant operations verified by item read-back; 49 distinct items. Spanish source copy plus English translations; explicit child order verified in both languages.
- Home hero wired to `8deb7b6b-9786-443e-af58-7b9046498b92` (8 slides).
- Home service grid wired to `bdb06461-a743-4d06-becc-72691d7213a2` (8 cards).
- Spain Header wired to `94254816-f37e-428d-9073-642fef450e5c` (7 links).
- All six datasource switches verified in en/es-ES; other instances and parameters unchanged.
- Existing intro, services photo band, careers and values-band datasource fields updated in both languages.
- Business statement `95938902-e783-4a11-ad9e-0e792dbea532`, cases `739636a6-d16e-4402-9422-9f490a3dda57` (2 cards), news `d50afbdb-436e-47c3-b42a-1753fb9ba552` (4 cards) placed and wired in both languages; instance IDs recorded under manifest `siteAdaptations.assembly`.
- FeatureCardsGrid exports `VarGroupCases` and `VarGroupNews` added. Spain definitions verified: `{71558F74-BC5E-42CF-9FC1-D6A616D96C69}` and `{4D100275-2C61-4DF8-BB1D-1C44B9317065}`. Both variants are selected on their new Home instances in en and es-ES. Existing Default/VarGroup preserved; temporary variant ordering restored and verified.
- Reversed FeatureHighlight wired to the careers datasource in both languages. Original normal-orientation careers and corporate cases removed in English only; Spanish removal is blocked by the MCP tool's missing language parameter.
- Image-only CTABanner now retains height; it previously collapsed when its title was empty.
- Header desktop breakpoint/spacing accommodates seven Spanish links, retaining the existing mobile menu.
- Five additive footer fields and its ComponentQuery verified. VarGroup footer now renders authored description, services and legal content with SDK helpers instead of placeholders. Spain en/es-ES and Global en/it-IT populated. Existing logo fields unchanged. Existing footer Standard Values verified.
- Global Italian Home component data/parameters compared with pre-write snapshot: unchanged. Global footer changes are additive; existing Global content fields were not overwritten.

### Checks

- 12 targeted Jest tests passed (Spain variants, empty/editable content, SmartMedia ALT tests).
- TypeScript `tsc --noEmit` passed.
- Prettier passed on all changed TSX files.
- Targeted ESLint: no errors; one pre-existing Carousel effect-dependency warning.
- Manifest/spec YAML parsed; `git diff --check` passed.
- No A/B tests or personalization flows returned for Spain Home in en or es-ES at inspection.
- Visual browser/Pages checks with the new code and published delivery are NOT complete.

### Live multisite diagnosis (2026-12-03)

- User added `vargroup-es.vercel.app` to the existing Vercel project, Production.
  `vargroup.vercel.app` remains Production; `www.scaiworkshop.dev` remains preview.
- Both production hosts return HTTP 200 and build SHA `936c44e`.
- The rendered Sitecore context and route IDs confirm **multisite already works**:
  Italy resolves `main-website` / `e2124310-f817-4644-8671-bff8e72b66d7`;
  Spain resolves `vargroup-spain` / `2e4b9250-4a6e-491d-9877-9fa488c25625`.
- Both pages show the older English Sustainability Report heading, but they are
  distinct sites. Live Spain still references old hero `5acdbb7c-3890-4e62-b1cd-3ddae10d7330`,
  not new hero `8deb7b6b-9786-443e-af58-7b9046498b92`; new news is also absent.
- Authoring-preview site discovery reports Global `it-IT` and Spain `es-ES`;
  published-live discovery reports `en` for both. Spain hostname is correct in both.
- SDK multisite is enabled by default; `src/proxy.ts` already runs locale and
  multisite proxies. No new multisite toggle or application is needed.
- Remaining work: publish settings/content and rebuild; extend `src/i18n/routing.ts`
  beyond its single locale; make static generation intentionally cover both sites.
  Use an explicit Italian hostname/default-language strategy so the SDK-generated
  default-site wildcard with English does not shadow Global language settings.
- Local generated `.sitecore/sites.json` is stale and does not reflect the live
  deployment. Regenerate through SDK tools; never hand-edit it.
- This diagnosis made no runtime code, Sitecore item, publication or deployment changes.

### Language routing implementation (local, not deployed)

Approved spec: `vargroup-language-routing.yaml`. The two existing market names
and domains are defined in `src/lib/markets.ts`; this is client-fork routing policy,
not an upstream starter change.

- `MarketLocaleProxy` extends the SDK proxy: Italy defaults to it-IT, Spain to
  es-ES, explicit /en stays English. First-segment matching avoids treating a
  nested content segment called "en" as the language. SDK query-site overrides,
  Preview site cookies, upstream editing locale and API/asset bypasses are retained.
- Both markets generate static routes with their own language sets. Missing
  required site discovery fails clearly rather than building only Global.
- The HTML document and Bootstrap now live at `app/[site]/[locale]/layout.tsx`,
  so server HTML gets the actual locale from params, retaining SSG. The supported
  Next.js `global-not-found` convention handles unmatched root routes.
- Site/locale guards return not-found for unsupported market/language pairs.
  Canonical URLs use the correct market origin and include /en for English;
  explicit default-locale prefixes canonicalize to the unprefixed market URL.
- 32 targeted tests pass against the actual SDK proxy chain and document/static
  helpers; the full suite passes **434 tests in 43 suites**. Production build,
  TypeScript and diff checks pass. Targeted ESLint has no errors; one warning
  concerns the existing Google Fonts link moved with the document layout.
- Production build generated 22 content routes across both sites and their
  supported locales. Nine local production HTTP checks pass against authoring-
  preview content: four primary URLs, two explicit default-language URLs,
  two unsupported market/language pairs, and a missing-page 404.
- Published-live Edge separately confirms Home exists in all four intended
  site/language pairs. Latest Spanish adaptation and updated Site Grouping
  language settings still need publication/deployed verification.
- Verification uses real HTTP Host headers. Node 24 fetch ignores a supplied
  Host header; the initial localhost-only results were a harness issue, corrected
  by using node:http. Evidence and reusable local verifier are in
  `docs/ai/demos/vargroup-es/language-routing-*` / `verify-language-routing.cjs`.
- First build hit obsolete Next dev route types after the layout move. Next
  regenerated them through its normal tooling; no generated types were edited.
- Next.js 16.4.2 tooling emitted a security-advisory upgrade warning. Dependencies
  were not changed; a separate security upgrade is recommended.
- No Sitecore writes, publication, push or deployment in this implementation.
  Interactive Pages editing, deployed checks, selector UI, translated slugs and
  hreflang availability mapping remain pending.

### Language switcher (verified locally, not pushed/deployed)

Spec: `vargroup-language-switcher.yaml`.

- Existing `NavigationHeader.VarGroup` gains a native, labelled language selector:
  Italiano/English for Global and Español/English for Spain. Visible beside the
  burger at all breakpoints; current language selected. Native labels are UI
  chrome, not authored content fields.
- Server checks the alternate via the configured Sitecore client. Only the same
  page item, same market and actual requested content language enables the link;
  missing/fallback/wrong-page translations and lookup failures are disabled.
  Localized-slug equivalence mapping remains separate work.
- Switching stays on the page and retains query/hash. The logo's Home link
  retains the selected language. Authored navigation links remain untouched.
- Sitecore editing/preview/Design Library disables switching and makes no
  alternate-page lookup; real Pages verification remains pending.
- Availability is computed with page rendering/prerendering. Publish/rebuild
  after adding translations; this does not add a per-click authoring API call.
- Providers carry serializable language options via a dedicated client context.
  The SDK regenerated its client import map; no generated files were hand-edited.
- 26 switcher/availability tests and all **460 tests across 45 suites** pass.
  TypeScript, targeted ESLint, formatting and agents checks pass. Production build
  passes after the existing Next.js security-upgrade reminder retry.
- Chromium checks passed at 320/768/1440 px on both markets, switching to English
  and back with query/hash preserved and no header overflow or page errors.
  Spain About also retains its page when switching; its English logo goes to /en.
  Header screenshots and results are in `docs/ai/demos/vargroup-es/language-switcher-*`.
- Previous routing commit `61ea0ef` is confirmed live on both production hosts:
  Italy defaults to it-IT and Spain to es-ES.
- No Sitecore items, layouts or content were changed by this task. No publication,
  deployment or push. Country switching and hreflang are not implemented here.

### Assembly result: English verified; Spanish requires two manual removals

The user explicitly confirmed removal of the two old layout instances. All nine
target sections now exist in the approved order in both languages. English has
exactly nine; Spanish still has the two obsolete instances in addition (eleven).

Target main order:
1. Existing HeroBannerCarousel (already wired).
2. Existing intro RichTextBlock.
3. Existing services-image CTABanner.
4. Existing service tiles (already wired).
5. New business-statement RichTextBlock, `VarGroup`.
6. Reuse the reversed FeatureHighlight instance `70ff0b3e-61dd-42d5-848d-613e5f89c4ba`, wiring careers datasource `fbb43c28-c72e-4d71-a168-f0114b8f3f47`.
7. Existing values CTABanner becomes the Spanish sustainability band.
8. New case-studies grid, `VarGroupCases`.
9. New news grid, `VarGroupNews`.

Manual step in Pages → vargroup-spain → Home → **es-ES**: remove only:
- Original case-history instance `3264292b-340c-4acc-a9d9-17595062705c` (old four corporate cases, not the new Spanish two-card section).
- Original normal-orientation careers instance `7c583107-6a38-4191-a470-5684c6eb4d54` (image left); retain reversed instance `70ff0b3e-61dd-42d5-848d-613e5f89c4ba` (blue panel left).

Both replacement datasources/variants were verified before removal. The MCP
`remove_component_on_page` tool returned success but changed only English; it
has no language argument. English removals are verified, not unknown outcomes.
Do not repeat those calls or recreate components. A read-only Edge probe could
not expose raw layout fields, so no unsafe full-layout reconstruction was used.
All old datasource items and six auto-created placeholders are preserved.
No A/B tests/personalizations were associated with the page. Global Italian
layout was rechecked after the removals and is unchanged.

Although site settings say shared layout, these tools changed FINAL layout per
language: additions have separate instance IDs in English and Spanish. After
the manual step, reread both languages and expect nine main components each.
`set_component_datasource.variantId` is NOT a presentation-variant selector.

### Localized paths (verified locally; source activation approved)

Spec: `vargroup-localized-paths.yaml`; activation checklist:
`vargroup-localized-paths.md`.

- Enabled the official Sitecore display-name configuration in source:
  `authoring/platform/App_Config/Include/Project/VarGroup.LocalizedUrls.config`.
  The user confirmed FMC-ORG/vargroup main as the authoring deployment source,
  authorized main/preview pushes, and accepted the additional Spanish URL impact
  from Articles=Noticias and Search=busqueda found in the pre-push audit.
  Effective runtime configuration still needs deployment verification.
- Pilot remains the existing Spain About item
  `{22EF6BAA-ADA4-4357-8869-F7ED0867B942}`. Preview and live Edge currently return
  `/About` for both es-ES and en. Proposed display names are `quienes-somos` and
  `about-us`; no CMS field, item name, template or layout was changed.
- Language navigation now resolves each language's URL by item ID, normalizing
  compact Edge IDs and dashed layout IDs. It verifies the returned route resolves
  to the same item, owning market and actual requested language. No title-derived
  slug mapping or guessed same-path fallback. Failures disable alternate links.
- Canonicals use the verified current-language URL, including when a legacy
  item-name alias is requested. Lookup failure retains the rendered request URL.
  Editing/preview/Design Library skip new URL lookups; interactive Pages remains
  unverified. SDK static generation and sitemap handler are unchanged.
- 78 targeted tests and **512 tests / 47 suites** pass. Production build,
  TypeScript, targeted lint, formatting and agents checks pass. The metadata test
  needed Jest aliases for the app's existing Sitecore module paths; no new
  test dependency was installed.
- 13 local production HTTP checks pass for status, language and canonical URLs.
  Existing About URLs work; proposed translated paths correctly remain 404
  until CMS activation. Chromium switches both markets at 320/768/1440 px and
  Spain About with query/hash preserved, no header overflow and no page errors.
  Evidence: `docs/ai/demos/vargroup-es/localized-paths-*`.
- Next.js 16.4.2 stopped the initial build for a security-upgrade reminder; normal
  retry passed. Upgrade recommended separately; dependency versions unchanged.
- Source activation and main/preview code delivery are authorized. No content
  publication, CMS edits, footer serialization, automatic Display name workflow
  or redirect activation is included. Native translation did not translate Display
  name in the user's test; pilot values will be set explicitly. After authoring
  deployment/publication, verify translated routes, sitemap entries and 301 rules.
  Delivery results go in `docs/ai/demos/vargroup-es/localized-paths-delivery.json`;
  passing local tests does not establish that the translated routes are published.

### Later milestones / caveats

- Locale routing is deployed at 61ea0ef. The language switcher is implemented
  and verified locally, not deployed. Country selection, hreflang, localised
  slugs, authored redirects and the remaining untranslated-page demonstration
  remain pending.
- Global-owned shared Cyber Security / About references, local CTAs and deliberate
  Spain copy remain planned. No third site.
- Current content links deliberately point to the public source sites until demo
  service/About routes are prepared. Do not claim a completed internal journey.
- Human review of translations, legal copy, image ALT and link destinations is
  still appropriate before publication.
- Serialized items under `authoring/` were NOT changed. Footer fields and query
  should be serialized only after explicit user approval; otherwise a later
  serialization deployment may revert the live authoring configuration.
- Code was pushed on user request to both `main` and `preview` at `936c44e`;
  production responses confirm that build. Publishing additive footer fields/query
  and datasource content remains necessary for the new footer to display fully.
- No Sitecore publication was performed by the agent. Do not equate deployed code
  with published content.

### Recovery records (gitignored; preserve them)

`docs/ai/demos/vargroup-es/` contains the adaptation journal, frozen operation
inputs, pre-change snapshots, individual wiring records and source extracts.
`upload-images/recovery-uploads.json` is the authoritative upload journal.
`assembly-state.json` and `assembly-ops/` record the composition changes; the
original adaptation journal remains unchanged. News additions were reconciled
from successful returned IDs and fresh page reads after a sandbox error rolled
back in-memory `store` state while remote writes persisted. No duplicate adds
were issued. Always reload the assembly journal from disk before a new script;
never treat in-memory store state as authoritative after a script error.
All completed operations are read-back verified. Do not rerun creation under
new names. Inspect existing journals before any further operation; an issued
operation with no verified result is an unknown outcome, not permission to retry.
The tracked manifest's original component paths intentionally remain Global;
Spain identities live in `siteAdaptations`, since both sites coexist.
