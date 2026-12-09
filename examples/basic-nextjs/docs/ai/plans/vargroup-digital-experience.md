# Var Group — Digital Experience service page

## Status

**Created and verified in authoring and local Preview rendering; synchronized `main`/`preview` code delivery authorized.** Latest verification: 2026-12-09. Commit, atomic push, remote SHA and rendering-deployment results are recorded in `docs/ai/demos/vargroup-services/delivery.json`. CMS publication remains pending; no authoring deployment or content publication is part of this delivery.

This is an incremental adaptation of the existing **Global/Italy `main-website`** site, following [the corporate reference](https://www.vargroup.com/Services/Digital_Experience). It does not rebuild the site or change Spain/Intranet content. Tooling identity in `docs/ai/config/project.yaml` now points back to `main/main-website`, as confirmed by the user. The environment marker folder was absent before the CMS writes.

## Created content and presentation

- Page: `/sitecore/content/main/main-website/Home/Services/Digital_Experience` — `ae908e70-5f85-44d7-8316-156e21d1a873`.
- Small Services index: `/sitecore/content/main/main-website/Home/Services` — `056f50ec-1cfa-4168-a8dc-2e4c23d91946`; the parent route did not previously exist.
- Both use the existing **Blank Page Template**, with English and Italian content and metadata. Existing corporate Header/Footer partial designs are inherited unchanged.
- Eight sections in each language: hero, introduction, six capability disclosures, photographic statement, approach, delivery, project and contact.
- Nine active datasource parents, six capability children and one Sammontana project child: **16 content items with verified English/Italian values**. Datasources are page-local; the same active datasource item IDs serve both language layouts.
- Three Content Hub assets: a six-second still of the original hero video, the editorial photograph and the Sammontana image. Localized ALT text is authored. No autoplay/video player was introduced.
- Project/contact links lead to the real corporate website. No contact form or submission integration is simulated.

### Variants

| Existing component | New exports / definitions |
|---|---|
| HeroBanner | `VarGroupService` |
| RichTextBlock | `VarGroupServiceIntro`, `VarGroupServiceBand` |
| FeatureCardsGrid | `VarGroupCapabilities` |
| CTABanner | `VarGroupServiceStory`, `VarGroupServiceContact` |

`FeatureCardsGrid.VarGroupCases` already existed in code and is reused for the project. Its Global Variant Definition was added: **six new React exports, seven new CMS definitions**. Native layout selections are verified; there is no service-page runtime variant override. All previous exports, schemas, ComponentQuery and Available Renderings remain unchanged.

Capability cards use keyboard-operable native disclosures. Editing mode opens them, prevents accidental summary collapse and exposes blank fields through SDK helpers. Their visual overlap is removed while editing. Authored rendering identifiers take precedence over the instance-specific discovery-link fallback.

## Verification

| Check | Result |
|---|---|
| Fresh authoring inspection | 15 checks pass: both page layouts/languages, collection order, variant names and restored sort order |
| Jest | **573 tests / 50 suites pass** |
| TypeScript | Pass |
| Build with Preview content | Pass, **43 static pages**, including both new routes/languages |
| Build with published content | Pass, **33 static pages**; the new pages are not in that published route set |
| Local HTTP | **10 checks pass**, covering new routes plus all three markets’ Home/language routes |
| Browser | **8 checks pass**: service page in both languages at 320/768/1440 and both index-to-service journeys |
| Responsive/accessibility behaviour | One H1, eight sections, six disclosures, images loaded, no horizontal overflow; keyboard open/close, discovery anchor and language round trips preserve query/hash |
| Targeted ESLint | No errors; existing Carousel effect-dependency warning remains |
| Agent checks / component validator | Pass |

An existing Intranet fallback test needed a more explicit type for its intentionally missing datasource fixture. This is a test-only correction, with no Intranet rendering or content change.

The first local browser harness stalled when starting the test server with a custom bind configuration. Using the repository’s established `next start --port` invocation with an explicit production environment restored responses. No application middleware or production configuration was changed. Verification does **not** claim to cover interactive Sitecore Pages/Design Library; that requires the new rendering-host code to be deployed.

## CMS operation details and retained items

- The initial `create_page` call rejected `{name, value}` pairs. A fresh read confirmed that no Services item existed. The corrected single-key-object field format created it once.
- The component response omitted an empty link field; a direct datasource read verified it. No duplicate component was added.
- Selection during native component addition temporarily placed each **new** variant first. Every change was restored immediately; all seven new definitions now have sort order `0`. Existing definitions and their relative order are preserved.
- The add-component API always creates a datasource. The nine Italian placements were subsequently rebound to the bilingual originals. **Nine automatic Italian datasource copies remain**, unused by these two layouts. Their IDs are recorded in the manifest. They were not deleted, and no claim is made about references elsewhere.
- English datasource references are paths; Italian references are GUIDs. Both resolve to the recorded active items. Verification accepts either exact recorded representation.
- The native English index link resolved to the unprefixed Italian-default URL. Its General Link now explicitly authors `/en/Services/Digital_Experience`; Italian retains the internal item reference. This is a content-level correction for this CTA, not a global URL-provider change.
- No complete layout XML replacement, component removal, personalization/A/B workaround, serialization change or dependency upgrade occurred. Existing Home content and navigation links remain untouched.

## Remaining delivery

1. Deliver the code and records to `main` and `preview` together, as explicitly authorized by the user on 2026-12-09. Record execution and verification in the delivery journal; Git delivery is separate from content publication.
2. Verify the rendering-host deployment SHA. The CMS page can then use the new variants in the actual Pages UI.
3. Publish **Services with its descendants** in `en` and `it-IT`, and publish the **seven new Headless Variant Definitions** under Global. Existing templates/renderings do not need modification.
4. Refresh/rebuild the rendering deployment after publication as necessary, then verify the actual public item identity, content, variants, canonical and language switching.

Prepared public paths, **not a claim of current public availability**:

- Italian: `/Services/Digital_Experience`
- English: `/en/Services/Digital_Experience`

## Records and evidence

- Spec/results: `docs/ai/plans/vargroup-digital-experience.yaml`.
- Durable item/variant/placement IDs: `docs/ai/manifests/sitecore-manifest.yaml`.
- Gitignored evidence: `docs/ai/demos/vargroup-services/` — `cms-state.json`, `operations/`, `authoring-verification.json`, `preview-verification.json`, build/test/check results and source captures. Do not force-add these files or replay completed operations.
- Review screenshots: `digital-experience-en-1440.png`, `digital-experience-it-IT-320.png`, plus both languages at all three tested widths.
