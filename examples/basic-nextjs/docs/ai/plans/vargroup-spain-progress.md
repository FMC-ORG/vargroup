# Spain incremental content adaptation

## State: partial — authoring changes verified, not published or deployed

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
- Business statement `95938902-e783-4a11-ad9e-0e792dbea532`, cases `739636a6-d16e-4402-9422-9f490a3dda57` (2 cards), news `d50afbdb-436e-47c3-b42a-1753fb9ba552` (4 cards) created but NOT placed yet.
- FeatureCardsGrid exports `VarGroupCases` and `VarGroupNews` added. Spain definitions verified: `{71558F74-BC5E-42CF-9FC1-D6A616D96C69}` and `{4D100275-2C61-4DF8-BB1D-1C44B9317065}`. Existing Default/VarGroup preserved. Neither new variant is selected on Home yet.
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

### Next: finish composition (specific removal confirmation requested)

Desired main order:
1. Existing HeroBannerCarousel (already wired).
2. Existing intro RichTextBlock.
3. Existing services-image CTABanner.
4. Existing service tiles (already wired).
5. New business-statement RichTextBlock, `VarGroup`.
6. Reuse the reversed FeatureHighlight instance `70ff0b3e-61dd-42d5-848d-613e5f89c4ba`, wiring careers datasource `fbb43c28-c72e-4d71-a168-f0114b8f3f47`.
7. Existing values CTABanner becomes the Spanish sustainability band.
8. New case-studies grid, `VarGroupCases`.
9. New news grid, `VarGroupNews`.

Remove from the Spain Home layout only AFTER specific user confirmation and
verification of replacement wiring:
- Original case-history instance `3264292b-340c-4acc-a9d9-17595062705c` (old four corporate cases).
- Original normal-orientation careers instance `7c583107-6a38-4191-a470-5684c6eb4d54` (the reversed instance will show careers instead).

Do not delete datasource items. Recheck page flows before removal. Preserve
layout language semantics: current page settings use shared layout, but MCP
reads say FINAL and changes were explicitly verified in both languages.
`set_component_datasource.variantId` is NOT a presentation-variant selector.
Use the documented verified variant selection/restore workflow for additions,
with durable pre-write intent and read-back; never blindly repeat a timed-out add.

### Later milestones / caveats

- Front-end locale support still needs en/it-IT/es-ES, country/language selectors,
  canonical/hreflang, localised slugs, redirects and untranslated-page behaviour.
- Global-owned shared Cyber Security / About references, local CTAs and deliberate
  Spain copy remain planned. No third site.
- Current content links deliberately point to the public source sites until demo
  service/About routes are prepared. Do not claim a completed internal journey.
- Human review of translations, legal copy, image ALT and link destinations is
  still appropriate before publication.
- Serialized items under `authoring/` were NOT changed. Footer fields and query
  should be serialized only after explicit user approval; otherwise a later
  serialization deployment may revert the live authoring configuration.
- Do not deploy the new footer code without publishing its additive fields/query
  and datasource content; the old live query only supplies the logo.
- No publication, deployment or remote Git push was performed in this phase.

### Recovery records (gitignored; preserve them)

`docs/ai/demos/vargroup-es/` contains the adaptation journal, frozen operation
inputs, pre-change snapshots, individual wiring records and source extracts.
`upload-images/recovery-uploads.json` is the authoritative upload journal.
All completed operations are read-back verified. Do not rerun creation under
new names. Inspect existing journals before any further operation; an issued
operation with no verified result is an unknown outcome, not permission to retry.
The tracked manifest's original component paths intentionally remain Global;
Spain identities live in `siteAdaptations`, since both sites coexist.
