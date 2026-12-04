# Var Group employee-home adaptation

## Dedicated Intranet datasources

Created and verified **three independent datasources with 19 children**, in English and Italian, under the existing Intranet Data folders. Originals retained; templates, queries and components reused.

| Existing Home section | New datasource                                          | Children |
| --------------------- | ------------------------------------------------------- | -------- |
| Resource cards        | `FeatureCardsGrids/Intranet - Employee Resources`       | 11       |
| Internal news         | `FeatureCardsGrids/Intranet - Company News`             | 4        |
| Featured briefing     | `HeroBannerCarousels/Intranet - Featured Announcements` | 4        |

**Not connected yet:** the datasource setter returned `presentation_details / ARGUMENT_NULL` (404). Fresh Preview reads confirm both Home layouts are unchanged. No removal/re-add, complete-layout overwrite or repeated write was used. The existing Italian variant choices were already Intranet-specific before this attempt and were preserved.

In Pages, select each of those three existing Home components and choose its new datasource, checking both `en` and `it-IT`. Keep the component order and other parameters. Then publish the Home and datasource descendants. The new IDs are supported by the existing frontend employee defaults, including English's retained `VarGroup` settings.

All 44 language versions were verified by field values, and all six collection/language reads verified child IDs and sort order. Content is an independent copy of the already-authored demo employee material, not a live HR integration. Detailed IDs, operations and the failed binding/read-back are in `docs/ai/demos/vargroup-intranet/datasources/`; spec: `docs/ai/plans/vargroup-intranet-datasources.yaml`.

## Current demo delivery — 2026-12-04T13:37:46.239Z

**Existing-site adaptation implemented; CMS content publication remains manual.** The guide is a reference, not a requirement to build a new platform. No login, private portal, HR integration or additional security work is included.

- Reuses the existing Intranet Home, ten datasource bindings and seven component files. No component removal/re-add or CMS layout overwrite.
- `src/lib/intranet-demo.ts` supplies the approved explicit hostname only while published discovery lacks it. Once the CMS entry exists, it is retained unchanged.
- Until the published site tree is available, static generation includes only the two known Intranet Home routes. Italy/Spain discovery requirements remain unchanged. Named live layout requests already resolve the correct Intranet Home.
- The public Intranet Home applies the eight employee presentations to its ten retained legacy bindings. This operates on a cloned layout, not CMS data. Different pages/sites, rebound datasources, explicit non-legacy variant choices, Pages editing, preview and Design Library are unchanged.
- The rendering bridge is a demo convenience, not proof that CMS variant parameters were edited. Native variant selection remains available in Pages after code deployment.
- Published/live build: **exit 0, 33 static pages**. **549 tests / 49 suites**, TypeScript and agent/component checks pass. Local production verifies both Intranet languages, eight main employee sections, one H1, no horizontal overflow at 320/1440, and language round trips. Italy/Spain routing remains correct.
- Fourteen local HTTP checks pass. Nine of ten local browser checks passed initially; the other reproduced the already-known Noticias initial-load hash removal, outside this adaptation. No new application error was reported.
- No draft content is exposed. The public site continues reading the live endpoint, so it displays the last published copy until the authored employee content is published.
- User requested delivery to main/preview. Execution SHA and public verification are recorded in `docs/ai/demos/vargroup-intranet/delivery/delivery.json` after the push.

**Remaining action:** publish `/sitecore/content/main/vargroup-intranet` with descendants and the intended `en` / `it-IT` versions in Sitecore, then refresh/rebuild delivery as needed. This tool connection does not provide publishing. That publication is separate from the Git push.

## Earlier preparation record (historical, before the runtime demo defaults)

**At that stage: content and code prepared; presentation selection and delivery pending.**

The user confirmed `vargroup-intranet.vercel.app` in the same Vercel application. The existing site was reused; no new site or collection was created.

### Applied and read back

- Tooling context in `docs/ai/config/project.yaml` now targets `main/vargroup-intranet`. Runtime SiteName remains **`intranet`**, not the folder name.
- Changed only `HostName` and `TargetHostName` on grouping `{85632D4E-7840-4E29-AAEA-160A6633DF40}` to the confirmed hostname. Preserved `StartItem`, language, POS, SiteName and all other fields.
- Created and verified eight Variant Definitions under the Intranet's own Headless Variants containers. Exact IDs are in the manifest and durable per-operation journals.
- Updated **36 existing content items in en and it-IT — 72 verified updates**. English is the authored baseline; Italian copy is localized for the existing default language and still warrants human review.
- Content: six internal navigation links, four featured communications, introduction, notice, eleven employee-resource cards, four news cards, learning, people/culture, help, footer and Home metadata.
- Reused approved public assets with localized ALT. No new asset upload or media-asset mutation.
- Existing datasource items and child membership/order retained. Referrer lookups on all ten direct datasources reported only Intranet Home or its local partial designs. No Italy/Spain content was edited.
- All updates have fresh pre-write snapshots and read-back checks for requested fields and unexpected changes. Two temporarily stale reads were reconciled by later reads without repeating the writes.

## Code

Added matching exports to the existing seven UIIM component files. Existing exports remain available and their presentation is unchanged.

- `Intranet`: NavigationHeader, HeroBannerCarousel, RichTextBlock, CTABanner, FeatureHighlight, SiteFooter.
- `IntranetQuickLinks`, `IntranetNews`: FeatureCardsGrid.
- Added `src/lib/intranet-presentation.ts` for shared layout classes and instance anchors. Authored `RenderingIdentifier` takes precedence; otherwise anchors use the existing `DynamicPlaceholderId`.
- Added `intranet` to `src/lib/markets.ts`: Italian default, English at `/en`, canonical origin `https://vargroup-intranet.vercel.app`.
- Regenerated SDK import maps using project tooling; did not hand-edit them.
- Added employee-component tests and extended routing/static-generation tests.

This is a public-safe demonstration, **not an authenticated employee portal**. No live HR transactions, employee identities, enrollment tracking, directory data, segmentation, CRM sync or search integration is claimed. Resource links go to actual sections of this demonstration, including an explicit explanation of the integration boundary.

## Presentation is NOT selected yet

`get_components_on_page` initially returned HTTP 500 for Intranet. After the hostname change it returned `presentation_details` / `ARGUMENT_NULL` (404), also with an explicit page version. The same tool can read Italy Home. `get_page` and content-item reads work; direct Preview Layout Service queries also work for the correct Intranet Home in both languages.

**The root cause is not established.** Do not rename runtime SiteName, move items, reconstruct layout XML, or use A/B-test tools as a workaround.

A fresh Preview comparison at **2026-12-04T12:40:07Z** confirms that all instance IDs, datasource bindings, order and parameters are unchanged in both languages. Components still select the old `VarGroup` / `VarGroupReversed` presentations. The new variants exist, but creation does not select them.

### Manual selection, if the editor is available

In **Page builder**, select the component → right-hand **Design** tab → first variant dropdown. This is a rendering variant, **not Personalize**.

Select these on **Intranet**, checking both `en` and `it-IT`:

| Item / existing component                              | New presentation     |
| ------------------------------------------------------ | -------------------- |
| Header partial design → NavigationHeader               | `Intranet`           |
| Home → HeroBannerCarousel                              | `Intranet`           |
| Home → RichTextBlock                                   | `Intranet`           |
| Home → first CTABanner / company notice                | `Intranet`           |
| Home → first FeatureCardsGrid / former Services        | `IntranetQuickLinks` |
| Home → second FeatureCardsGrid / former Case Histories | `IntranetNews`       |
| Home → both FeatureHighlight instances                 | `Intranet`           |
| Home → final CTABanner / help                          | `Intranet`           |
| Footer partial design → SiteFooter                     | `Intranet`           |

The datasource names still identify their cloned origin; their authored titles now identify their employee purpose. Do not remove/re-add components, change datasource IDs, or alter other rendering parameters.

If Page builder cannot load, **Content Editor → Presentation → Details → Final Layout** provides a separate manual path for the selected item version/language. Use the existing component's parameters to select the variant; do not replace the complete layout. Check language-specific final layout overrides rather than assuming a shared-layout change affects every version.

Paths:

- `/sitecore/content/main/vargroup-intranet/Home`
- `/sitecore/content/main/vargroup-intranet/Presentation/Partial Designs/Header`
- `/sitecore/content/main/vargroup-intranet/Presentation/Partial Designs/Footer`

The rendering host must have the new code before the editor can display these variants correctly. If either editor fails, diagnose that issue rather than treating this manual path as verified.

References:

- [Select a component variant](https://doc.sitecore.com/sai/en/developers/sitecoreai/content-modeling-and-presentation/sitecoreai-for-developers/content-editor-items/components/create-a-variant-for-a-component.html)
- [Shared versus final layout](https://doc.sitecore.com/sai/en/users/sitecoreai/manage-content/content-editor/creating-and-editing-items/editing/edit-the-layout-of-an-item.html)

## Verification

- Full Jest run: **537 tests / 48 suites passed** at initial verification; see manifest for any later rerun count.
- TypeScript: passed.
- Targeted ESLint: no errors; one pre-existing Carousel effect-dependency warning in FeatureCardsGrid.
- Six browser checks: `en` / `it-IT` at **320, 768 and 1440 px**. No horizontal overflow, clipped news links, broken section anchors or page errors; all images loaded after triggering lazy loading. Mobile menu opens and closes with Escape.
- A 320px header overflow and clipped news-card links were found and corrected during review.
- **Browser scope:** a temporary development-only route used real Preview content but selected variants only on a cloned response. It did not write CMS layout. The route was removed and the owned review server stopped. This is not a Pages, published-layout or live-delivery verification.
- Production Italy/Spain now run the separately delivered security commit **`eea04db`**. Eight public HTTP identity/language/canonical/build-SHA checks and eight public browser round trips passed on 2026-12-04 at 13:16 UTC.
- Production Intranet still resolves to **Italy Home**, not Intranet, at that same security build SHA. Published site discovery still omits Intranet, and the last published-content inspection found the old corporate copy.
- The earlier **SecurityFatalError for Next.js 16.4.2** is resolved by the separately authorized **16.4.6** dependency patch. The original worktree now completes its Preview build successfully with **39 static pages**; **537 tests / 48 suites** and TypeScript pass again. No security-guard bypass was used.
- The isolated dependency-only delivery passed a production build using **published/live content**, producing **31 static pages**, plus **512 tests / 47 suites**, TypeScript, agent/component validation, 12 local HTTP checks and 8 local browser checks. These are different source scopes; do not confuse the Intranet worktree with the delivered commit.
- Full npm audit is not clean: 29 affected dependency entries remain (24 moderate, 4 high, 1 critical), with no Next.js entry. Global lint retains the same 22 errors and 18 warnings; no new error locations/rules were introduced. See `docs/ai/plans/vargroup-next-security.md`.

## Delivery gates

1. Resolve the presentation-editing blocker or apply the variants manually, then verify the actual Preview layout in both languages.
2. Next.js security blocker resolved and Preview build green. Revalidate after actual presentation selection; a Preview build does not establish published-site readiness.
3. Publish Intranet settings, content, partial designs and variant items as appropriate. Confirm **live site discovery contains `intranet` with the exact approved hostname** before a live-content build; static generation intentionally fails if a required site is absent.
4. The requested security-only patch was delivered to **main and preview atomically**. Intranet code/configuration and prior recovery records remain uncommitted in `vargroup-es-content`; preserve them and satisfy the published-site gate before delivering this adaptation.
5. Rebuild and verify actual Home ID, site, languages, canonicals, language navigation, resource anchors and responsive appearance on the public Intranet domain. Retest Italy/Spain.

No Sitecore publication or authoring deployment was performed by the assistant. The separately authorized dependency-only patch **`eea04db8c06be46920d7b387485435fd6223cb84`** was pushed to main/preview and its automatic Vercel deployment was verified publicly. **The employee-home code was not included.** The original worktree was fast-forwarded to that commit, preserving all 20 pending files byte-for-byte before updating these progress records. No stash or history rewrite was used.

## Durable evidence (gitignored; do not force-add)

`docs/ai/demos/vargroup-intranet/`:

- `hostname-journal.json`: exact before/after, two changed fields, approval and response.
- `operations/variant-*.json`: eight creates with parent snapshots and read-back.
- `content-operations.json`, `content-batches/`, `operations/content-*.json`: 72 updates with before/after and returned version.
- `prepare-content.cjs`, `apply-content.js`: generation/application helpers. **Do not rerun writes with existing journals.** Reconcile from disk first.
- `inspection/`: original layouts, item snapshots, referrer results, variant containers and after-layout snapshots.
- `state-verification.json`, `verify-state.cjs`: Preview/live discovery, twelve layout reads and public host identity checks.
- `review-browser.json`, `verify-review.cjs`, `review-*.png`: six final scoped UI checks.
- `review-page.fixture.tsx`: archived development-only review fixture; not present in the app route tree.
- `build.log`, `build-final.log`: historical failed build attempts with the security advisory. Sanitize any logs before displaying them; never expose credential-bearing URLs.
- `security/`: before/after audits, successful isolated live-content and full worktree Preview builds, test/lint comparisons, local/public HTTP and browser verification, preserved-file snapshot and security delivery journal. This evidence does not select or publish the employee variants.
