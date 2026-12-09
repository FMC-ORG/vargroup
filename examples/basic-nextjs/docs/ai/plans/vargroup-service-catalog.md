# Var Group service catalog — bounded pilot

## Status

**Catalog, references and frontend integration created and verified locally, including WithImages in both languages. Partial: deployed inline editing/Design Library checks and publication remain pending; Git/deployment status is tracked separately below.** This task does not automatically wire a detail page from one service selector.

Scope: Global `main-website`, English and Italian. No existing page/content item was moved, deleted or re-created. No Spain/Intranet content was changed. The existing shared FeatureCardsGrid template/rendering receives one optional field/query extension; unset selections preserve existing behavior across all sites.

## What authors can use

### Catalog

`/sitecore/content/main/main-website/Data/Services/Digital Experience`

- Service item: `{E35C9E2C-224F-4E04-9C30-89A9BEBF79BB}`.
- Template: `/sitecore/templates/Project/fmc-custom-demo/Data/Service` — `{86F02820-B917-42C6-A2D5-87CFDE515C0D}`.
- Inherits existing FeatureCardItem fields: `CardTitle`, `CardDescription`, `CardImage`, `CardLink`.
- Adds seven shared Droptree references: `HeroContent`, `IntroContent`, `CapabilitiesContent`, `StoryContent`, `ApproachContent`, `ExecutionContent`, `ProjectsContent`.
- References point to the **same existing datasource IDs** used by Digital Experience. Their physical location remains under the existing page's Data folder. Contact is deliberately excluded and remains local.
- The card summary/image were initialized from current authored hero content, not a stale preparation script. Card summary and hero copy are separate editorial fields; changing one does not implicitly rewrite the other.
- English/Italian card fields and seven structural references verified. Language versions are separate; no automatic translation is implied.
- The catalog folder exposes **Service** as an insert option. New services can be created there without creating a copy for every list.

### Selection-only datasource

`/sitecore/content/main/main-website/Home/Services/Data/Services_-_Catalog`

ID: `{43D8814F-3DA8-418C-AC7F-81DCA7802298}`.

The new `SelectedServices` Multilist selects Digital Experience. The datasource has **zero child cards** and is used by both index-language layouts. Authors can select/order catalog references instead of copying service cards.

If `SelectedServices` is empty, the component uses its existing children. Therefore a selection-only list should have no children; clearing its selection then displays no cards. An explicit selection containing missing targets does not fall back to unrelated child cards. The frontend preserves authored GUID order, ignores missing/null targets and deduplicates repeated references, retaining the original SDK field objects and editing metadata.

The ComponentQuery keeps `children(first: 20)` and adds `SelectedServices.value` plus typed targets through the built-in GraphQL `MultilistField` type. This is not a generated template-name fragment. The complete query was checked against the real Preview endpoint, including the existing eleven-card Global collection.

## Detail page: preserved, not automatically reconfigured

The existing `/Home/Services/Digital_Experience` still has its original **eight components in each language**. Fresh presentation and content snapshots were compared after the changes. The new catalog references its existing blocks; changing a catalog block pointer does **not** automatically rebind those page components.

A future service-page template with one selector and automatic detail-section binding is a separate implementation step. No blank-page template migration or runtime presentation override was introduced in this pilot. Do not delete the existing detail page's Data subtree: the catalog still references those items. Making those blocks physically independent of the page would require a separately checked migration preserving IDs and all references.

## Visual variant — resolved by the user

The native add-component API initially selected `VarGroupCapabilities` for both new index lists. Its negative bottom margin overlapped the footer when used as the final index section.

The user selected **WithImages** in both `en` and `it-IT`. Fresh CMS read-back confirms that only the variant changed: the component instances, datasources, other parameters and overview hero are unchanged. A clean-cache Preview build and browser checks at 320/768/1440 confirm one image card, the correct localized detail link, no horizontal overflow and no footer overlap. Desktop and mobile screenshots were inspected.

| Language | New component instance |
|---|---|
| en | `{57A93E1E-9957-4936-B476-56A4DAE0CD1E}` |
| it-IT | `{E4F301BA-D84F-403B-ACDA-B33C9583A3FB}` |

Existing WithImages definition: `{0378DF47-C562-4BE1-8BA7-DFE429A2015A}`.

The connection exposes no ordinary rendering-variant setter. Personalization/A-B tools and `set_component_datasource.variantId` are not substitutes. No raw layout XML write, existing variant reordering, or remove/re-add workaround was used.

One Italian datasource automatically created by the API was retained after rebinding to the bilingual original: `{89F06C2D-B61F-4529-B42D-A7091F56FC27}`, `/sitecore/content/main/main-website/Home/Services/Data/Services_-_Catalog_-_it`. It is not referenced by these two placements; no deletion was authorized.

## Verification

- **593 tests / 51 suites pass**, including every existing grid export consuming a catalog selection, legacy fallback, raw GUID ordering, missing/null targets and blank editable fields.
- TypeScript and agent checks pass; targeted ESLint has no errors and only the existing Carousel hook-dependency warning. Component validation passes.
- Published-context build passes: **33 static pages**.
- Clean-cache Preview build passes: **44 static pages**. No new page was created by this pilot; route discovery is read fresh from authoring.
- **10 local HTTP checks and 12 browser checks pass**, covering both service languages, the three market Homes, detail-page regression at 320/768/1440, and catalog-to-detail journeys at those widths.
- **9 final authoring checks pass** for unchanged existing presentation/content, shared detail references, inherited schema/default title and catalog insert options.
- Follow-up: **4 authoring checks**, a fresh 44-page Preview build, and **10 HTTP / 12 browser checks** pass after WithImages selection. Both detail layouts still have eight unchanged components. Native variant selection is verified; deployed inline field editing and Design Library interactions remain unverified.

The first browser run correctly failed: an incremental build reused cached index layouts containing only the old hero. Direct Preview already contained the new grid. Saving the previous generated cache outside the repo and rebuilding, with no code/content change, produced the new grid and passing browser checks. This was a local build-cache issue, not a missing catalog reference. The failed report is retained.

Template system fields (`__Standard values`, `__Masters`, raw `__Sortorder`) are not all echoed by MCP. Preview's item API does not expose template-tree items; insert-option lookup also failed for the folder's template SV. Definitions and field types/sources were read back, actual catalog insert options and default title inheritance were checked, and template field order was observed. Raw system pointers remain listed for Content Editor inspection; they are not falsely marked as directly read back.

## Delivery and publication

The user authorized synchronized `main`/`preview` code delivery, together with the [additional service selections](vargroup-service-selections.md). The exact commit, push result and independently checked rendering deployment are recorded in `docs/ai/demos/vargroup-services/catalog/delivery.json`. No CMS publication was performed. A host still running the earlier `3bf54f4` frontend cannot consume `SelectedServices`; verify the updated rendering host before expecting the lists to render in hosted Pages.

WithImages is now selected and verified. After delivering code, publication includes the new Service/Service Catalog Folder templates and standard values, the new SelectedServices field, updated FeatureCardsGrid rendering definition, catalog folder/item, and Services index/datasource in the intended languages. Publishing the original detail page and its existing dependencies remains a separate pending delivery item from the preceding task.

**Serialization was not edited:** adding the new definitions/field and updating the existing serialized ComponentQuery needs separate approval under repository rules. No authoring deployment is required merely to execute these already-created authoring changes.

## Evidence

- Spec: `docs/ai/plans/vargroup-service-catalog.yaml`.
- IDs/state: `docs/ai/manifests/sitecore-manifest.yaml`.
- Gitignored journals and checks: `docs/ai/demos/vargroup-services/catalog/`.
- Authoritative operation state: `cms-state.json`; never replay completed creates.
- `inspection.json`, `authoring-verification.json`, `preview-verification.json`, build/test results and screenshots.
- `preview-verification-stale-build.json` retains the failed cached-build check.
- `user-variant-verification.json`, `withimages-authoring-verification.json` and `withimages-verification.json` record the successful follow-up. Screenshots: `catalog-withimages-en-1440.png`, `catalog-withimages-it-IT-320.png` and both languages at each tested width. Earlier reports/screenshots retain the pre-fix state.
