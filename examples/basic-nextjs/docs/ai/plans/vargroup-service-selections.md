# Var Group — reusable service selections

## Result and scope

Created and verified **nine additional Service records and three selection-only FeatureCardsGrid datasources**, each in English and Italian, under Global `main-website`. The existing Digital Experience record is reused unchanged: the catalog now has ten services.

This is a content expansion of the [service-catalog pilot](vargroup-service-catalog.md), not another component/schema/query implementation. No page, existing datasource, presentation binding, variant definition or Digital Experience detail block was changed. Spain and Intranet content remain untouched. New service detail-block references are blank; no additional local detail pages were created.

The group names are editorial demo selections, **not official Var Group taxonomy**. Copy is a concise adaptation of the corresponding official service pages, with separately authored Italian translations. Images were taken from those same service pages and imported into Content Hub; no runtime hotlinks to the source image domain or new Next.js image configuration were introduced.

## Datasources available to authors

Folder: `/sitecore/content/main/main-website/Data/FeatureCardsGrids`

| Datasource | Selected services, in order | Item ID |
| --- | --- | --- |
| Services - Experience and Business | Digital Experience; Business Applications; Multimedia & Workspace; Data Science | `bcb383c3-d834-47c1-9844-0b0907c3ac32` |
| Services - Technology and Operations | Digital Evolution; Cyber Security; Digital as a Service | `c1e8d695-ea92-4b04-8ab6-dc60a97e8911` |
| Services - Data and Innovation | Data Science; Industrial Digital Twin; Industry Solutions; Sustainability Solutions | `33e1bf98-b52d-4925-8f54-d428790e4362` |

Each datasource contains `Title`, `Description` and ordered `SelectedServices` references, with **zero child cards**. Data Science references the same item in the first and third selections. Editing its catalog fields therefore affects both lists, rather than requiring two copies to be maintained.

Once the updated rendering host is available, authors can select a FeatureCardsGrid in Pages, keep **WithImages**, and choose one of these datasources. Selection remains an author action: these lists were **not automatically placed on, or substituted into, any page**. Existing Services index placements still use `Services_-_Catalog`, containing Digital Experience only.

## Catalog records and official sources

Folder: `/sitecore/content/main/main-website/Data/Services`

| Item | ID | Official English source |
| --- | --- | --- |
| Business Applications | `66134f6d-8358-413c-9100-ad54b67a6ddb` | [Business Applications](https://www.vargroup.com/en/Services/Business_Applications) |
| Multimedia Workspace | `5bc51dd0-7e6c-4639-9cda-cdc1dccbb7cf` | [Multimedia & Workspace](https://www.vargroup.com/en/Services/Collaborative_Workspace) |
| Industry Solutions | `f724228c-efcb-4f7f-baa1-ebb74b5345a7` | [Industry Solutions](https://www.vargroup.com/en/Services/Industry_Solutions) |
| Cyber Security | `88179017-8f4c-4ca6-9456-405b16770154` | [Cyber Security](https://www.vargroup.com/en/Services/Cyber_Security) |
| Data Science | `7840df32-4f11-4b4e-9e42-aa08ef229415` | [Data Science](https://www.vargroup.com/en/Services/Data_Science) |
| Digital as a Service | `253a12b5-c655-4f1b-bb69-b7ba7b7f2ecd` | [Digital as a Service](https://www.vargroup.com/en/Services/Digital_As_A_Service) |
| Digital Evolution | `326be13b-d63d-497e-a13f-d49a7d513511` | [Digital Evolution](https://www.vargroup.com/en/Services/Digital_Evolution) |
| Industrial Digital Twin | `3813ef61-60c2-40b4-ac01-51f1b4614da7` | [Industrial Digital Twin](https://www.vargroup.com/en/Services/Industrial_Digital_Twin) |
| Sustainability Solutions | `dba86070-9cb6-4f5f-b147-cc6d2d34822a` | [Sustainability Solutions](https://www.vargroup.com/en/Services/Sustainability_Solutions) |

Digital Experience remains `e35c9e2c-224f-4e04-9c30-89a9bebf79bb`, with its existing local English/Italian links and seven shared block references.

New records have title, summary, image, localized ALT and a link to the official service. Italian links use the official site's Italian navigation destinations (`/it-IT/Services/<slug>?changeLanguage=it-IT`), verified with cookie-aware requests. A plain fetch followed redirects without retaining the language cookie and incorrectly received English for both URLs; the subsequent checks verified distinct Italian content. Do not infer translated destinations merely from HTTP 200 or guessed `/it/` URLs.

## Verification and limitations

- **12 items / 24 language versions:** create/update followed by field read-back.
- **6 real Preview ComponentQuery checks:** ordered selections of 4/3/4 services in both languages, no child copies, complete SDK card fields and correct links.
- **9 images:** verified uploaded assets and accessible image responses.
- **18 official source pages:** successful English/Italian responses with distinct localized content.
- **9 preservation checks:** both index/detail layouts, existing Digital Experience and legacy service collection in both languages, and the rendering definition remain unchanged.
- Existing application checks: **593 tests / 51 suites**, TypeScript, agents and component validation pass. Targeted lint has no errors; the existing Carousel dependency warning remains.
- Clean builds pass: **33 published-context pages / 44 Preview pages**.
- Existing-page regression: **10 HTTP / 12 browser checks** at 320/768/1440 pass, including the WithImages footer fix. These browser checks exercise the unchanged pilot index and detail pages, **not placements of the three new lists**.
- Actual hosted Pages inline field editing, selecting these datasources on a page, and Design Library interaction remain unverified. Source-inspired copy remains suitable for human editorial review.

## Delivery and publication

The user authorized synchronized code delivery to `main` and `preview`, including the original catalog frontend support and this content record. Git/deployment status and the exact SHA are recorded in `docs/ai/demos/vargroup-services/catalog/delivery.json`; do not infer deployment from a Git push.

**No Sitecore content publication was performed.** For a chosen page, publish its intended datasource and selected service dependencies, as well as the original pilot's template/field/rendering-query dependencies. The other lists do not need page placements simply to exist as reusable datasources. Original Digital Experience publication remains pending separately.

**No serialized items were edited.** Reconciliation of the original pilot's definitions and rendering query with `authoring/items/` still requires separate approval. An authoring deployment using older serialized definitions must not be assumed to preserve the newer authoring query.

## Evidence

- Normalized spec: `docs/ai/plans/vargroup-service-selections.yaml`.
- Created item IDs and Content Hub asset records: `docs/ai/manifests/sitecore-manifest.yaml`.
- Gitignored evidence: `docs/ai/demos/vargroup-services/catalog/expansion/`.
- Durable operations: `cms-state.json`, `operations/`; do not replay completed creates.
- Provenance/content: `sources.json`, `official-sources.json`, `copy.json`, `content.json`, `images/image-manifest.json`.
- Checks: `preview-verification.json`, `preservation-verification.json`, `verification.json`.
