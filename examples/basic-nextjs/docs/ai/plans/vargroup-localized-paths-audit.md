# Localized paths — activation readiness audit

Checked: 2026-12-04. The audit was read-only against Sitecore. Subsequently the
user approved source activation and main/preview delivery, including the two
new Spanish URL impacts. No content or serialized-item changes are included.

## Deployment source

User confirmed **FMC-ORG/vargroup**, branch **main**, as the SitecoreAI authoring
deployment source. The local platform/build files inspected match origin/main.
The environment has exactly the two expected sites; Environment Markers is absent.

## Initial URL inventory — 2026-12-04 09:33 UTC

- Global: five routable pages in it-IT and en.
- Spain: six routable pages in es-ES and en.
- Total: **22 page/language combinations**, queried against preview and live Edge
  (**44 item reads**).
- All items resolved in the requested language and owning site.
- At the initial audit, every effective display name equalled its item name.
  No unexpected differences were found then; see the pre-push recheck below.
- About remains `/About` in both Spain languages. Proposed display names are
  `quienes-somos` / `about-us`; neither has been written.
- This is an inventory of currently routable pages, not proof of the effective
  platform configuration or a guarantee about unpublished pages. Confirm
  post-activation URLs, collisions, redirects and sitemap output separately.
- Initial six-alias query exceeded Preview's aggregate depth limit (18 > 15).
  The read-only audit was rerun in groups of three; all reads succeeded.

Evidence (gitignored):
`docs/ai/demos/vargroup-es/localized-paths-audit/url-audit.json`,
per-site/language page inventories, and `inspect-urls.cjs`.

## Pre-push recheck — 2026-12-04 10:03 UTC

After the user authorized activating the source patch and pushing main/preview,
the page inventories and all 44 preview/live reads were refreshed. Two Spanish
authoring values have changed since the initial audit:

| Page     | Item ID                                | New es-ES Display name | Current Edge path |
| -------- | -------------------------------------- | ---------------------- | ----------------- |
| Articles | {C845C0B6-11A6-4497-9061-B48C18DA9050} | Noticias               | /Articles         |
| Search   | {337C9658-3F63-4414-87E3-7B9C2BCC9A51} | busqueda               | /Search           |

Published values still match the old item names. About still has Display name
About in both languages. These were read-only observations, not agent edits.

Enabling the shared URL provider can therefore affect these two pages too,
with expected Spanish paths /Noticias and /busqueda once published (verify the
actual generated paths after deployment). The user subsequently confirmed this
additional impact; the activation hold is lifted. Do not revert the author's
values to keep the pilot narrow.

Evidence: `docs/ai/demos/vargroup-es/localized-paths-activation-audit/`.
The user explicitly excluded footer serialization and automatic Display name
generation from this activation. Neither is a prerequisite imposed by Sitecore.

## Deployment semantics — correction/clarification

The checked `xmcloud.build.json` has **no explicit deployItems selector** and
**no scsModules or publish post-action**. The official build documentation says
that omitting deployItems includes **all modules from sitecore.json as IAR**.
Thus absence of deployItems does **not** mean serialized items are ignored.

IAR is not a database serialization push: existing database overrides take
precedence over IAR definitions. Do not claim that the current deployment will
automatically overwrite the authoring edits. No database-push action was found
in the checked build configuration.

There is nevertheless verified repository drift. It affects reproducibility
and would matter if someone later performs a database serialization push or
resets a database override. The content module permits CreateUpdateAndDelete
for the Global subtree; **do not run a broad ser push as a repair**.

No deployment config, module scope, database override or item has been changed
or deleted by this audit.

## Bounded proposed serialization update — awaiting approval

Existing template:
`/sitecore/templates/Project/fmc-custom-demo/Components/Navigation/SiteFooterData`.

The template ID, bases, Data section and Standard Values item match. Standard
Values are empty; no Standard Values edit is needed for this reconciliation.

Add these five existing field definitions to source control, preserving IDs,
parent `{8B62B9FA-550E-4A40-AD2B-5912AF050E8F}` and field types:

| Field            | Type             | Existing item ID                       |
| ---------------- | ---------------- | -------------------------------------- |
| BrandDescription | Rich Text        | {E316DBAA-8646-4EED-92C5-3BE0E7BA11F9} |
| ServicesTitle    | Single-Line Text | {8C1327F3-390D-47E2-9C9B-D0BFE82E1E37} |
| ServiceLinks     | Rich Text        | {785ECA69-5105-4FEF-B157-68A79638E334} |
| LegalText        | Single-Line Text | {AB975EBB-26E9-4D44-9945-ACECD06D3D05} |
| LegalLinks       | Rich Text        | {59F0DDFD-F144-48EF-A3AD-C43D031CE574} |

Files go under:
`authoring/items/project/items/templates/fmc-custom-demo/Components/Navigation/SiteFooterData/Data/`.

Update only the ComponentQuery in:
`authoring/items/project/items/renderings/fmc-custom-demo/Navigation/SiteFooter.yml`
to match the authoring-verified query (BrandLogo plus those five fields).

**Six serialized files total.** No content/data items, page layouts, site settings,
variant definitions, module inclusion rules, workflows, build configuration or
credentials are part of this proposal. No new Sitecore items are needed.

Read-back evidence: footer-rendering.json, footer-template.json,
footer-data-section.json and footer-standard-values.json under the audit folder.

## Still pending

- Footer serialization is deferred and excluded; any later changes still require approval.
- Verify effective URL-provider configuration after deployment; the patch is enabled in source with user approval.
- Snapshot, set and verify the two pilot display names.
- Coordinate authoring deployment, content publication and Vercel rebuild.
- Verify actual translated URLs, SDK generated routes, 301 rules and sitemap.
- Interactive Pages editing/preview and the separate Next.js security upgrade.

## Sources

- [Build configuration — deployItems default and post-actions](https://doc.sitecore.com/sai/en/developers/sitecoreai/deploying-sitecoreai/the-sitecoreai-build-configuration.html)
- [IAR database override precedence](https://doc.sitecore.com/sai/en/developers/sitecoreai/development/using-items-as-resources.html)
