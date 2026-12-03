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
