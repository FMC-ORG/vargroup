# Localized paths — Spain About pilot

## Enabled in source — deployment and publication are separate

- Existing page: `/sitecore/content/main/vargroup-spain/Home/About`,
  ID `{22EF6BAA-ADA4-4357-8869-F7ED0867B942}`.
- Existing item name stays **About**. Proposed display names: **quienes-somos**
  in es-ES and **about-us** in en. Titles/navigation labels are separate fields.
- Native CMS display-name routing supplies the URLs. The frontend must not
  manufacture slugs from page headings or use a hardcoded About URL map.
- The user authorized source activation and pushes to main/preview, including
  the new Spanish Articles=Noticias and Search=busqueda display-name impact.
- No item rename, language content/layout edit, publication, redirect activation,
  footer serialization or automatic Display name workflow is included.
- Patch: `authoring/platform/App_Config/Include/Project/VarGroup.LocalizedUrls.config`
  (path relative to repository root). It takes effect after authoring deployment;
  source activation is not proof the runtime configuration is already applied.
- Delivery SHA and read-back results are recorded in the gitignored
  `docs/ai/demos/vargroup-es/localized-paths-delivery.json` journal.

## What the frontend does

`src/lib/localized-page-path.ts` queries each language's `Item.url.path` and
`Item.url.siteName` by stable item ID via the configured Content SDK client.
The environment's schema was checked: `Item.url` has no siteName argument, so
the returned owning site is checked instead. Compact Edge GUIDs and dashed
Layout Service GUIDs are normalized.

The returned path must resolve through the SDK to the same page ID, site and
actual language. Missing translations, stale route indexes, wrong-site URLs and
lookup failures disable the alternate option. No guessed same-path fallback.
The current-language canonical uses a verified preferred path when available;
otherwise it retains the already-rendered request path. Public language prefixes
remain governed by the existing market policy (unprefixed es-ES, /en English).

Editing, preview and Design Library skip the new URL lookup. Sitecore controls
language there. Existing client switching preserves query/hash.

SDK static route generation and the SDK sitemap handler remain in place.
Their output must be checked after publishing; this change does not assert that
the existing sitemap language/hostname configuration is correct.

## Activation checklist — coordinate before proceeding

1. **Authoring deployment source confirmed:** the user identified
   **FMC-ORG/vargroup / main** on 2026-12-04. A Vercel deployment does not install
   this platform configuration.
2. **Footer serialization is deferred.** The readiness audit found five footer
   fields missing from the repo and an old rendering query. The user excluded
   these six `authoring/items/` changes from this activation. The current deployment
   includes all modules as IAR; database overrides take precedence, and no
   scsModules database-push action is configured. Do not imply that a normal
   deployment necessarily overwrites the edits, delete database overrides,
   run a broad serialization push or disable serialization as a shortcut.
   See `vargroup-localized-paths-audit.md` for the bounded proposal.
3. **Audit URL impact.** The cookbook patch changes the shared localized provider
   and URL builder, not just this item or this site. Inspect existing per-language
   display names across all affected sites; plan legacy redirects and resolve
   duplicate sibling paths. Initial audit found no differences; the pre-push
   recheck found Spanish Articles=Noticias and Search=busqueda. The user explicitly
   confirmed this added impact. This does not cover every unpublished item or
   prove post-activation routing. Verify effective configuration after deployment.
4. **Snapshot and set pilot display names.** Recheck Environment Markers and save
   per-language snapshots before using the appropriate marketer connection:
   es-ES = `quienes-somos`, en = `about-us`. Do not change item name, ID, heading
   or navigation label. Verify the saved display names in each language.
5. **Deploy the enabled patch.** The source file now has its active `.config`
   extension. The existing Platform.csproj includes App_Config files; no
   project-file or build-configuration edit is needed. Deploy the correct
   authoring environment and verify the effective configuration using authenticated
   `/sitecore/admin/showconfig.aspx`. Check case-sensitive `linkManager`,
   `urlBuilder`, and `useDisplayName`.
6. **Publish routes.** The cookbook calls for a full site publish to rebuild
   routes. Review unrelated drafts/placeholders first; do not publish unfinished
   content just to test this pilot. Verify on published Edge that each item URL
   and route resolves in the intended language.
7. **Coordinate legacy redirects.** Prepare and verify Sitecore 301 redirect rules
   for Spain `/About` → `/quienes-somos` and `/en/About` → `/en/about-us`;
   inspect the existing redirect configuration before choosing rule syntax and
   language handling. Test query preservation and prevent cross-market redirects
   or loops. No redirect rules have been created by this task.
8. **Rebuild the rendering host after publication.** Static routes and switcher
   availability are computed at build/render time. A code push alone does not
   publish content. Push both main and preview only on user request.
9. **Verify:** target paths, correct item ID/language, switcher round trips with
   query/hash, English logo Home link, canonical URLs (including old item-name
   aliases), sitemap entries, legacy 301s, untranslated-page disabling, 404s,
   both markets' existing routes and real Sitecore Pages editing/preview.

Expected public paths:

- `https://vargroup-es.vercel.app/quienes-somos`
- `https://vargroup-es.vercel.app/en/about-us`

Also validate the user-authored Spanish Articles/Search display names: expected
paths `/Noticias` and `/busqueda` after publication. Do not silently lowercase
Noticias or alter its authored value. Plan redirects for their old paths too.

The user tested native translation and reported that Display name was not
translated. This pilot uses explicit manual values; custom workflow automation
is deferred.

## Rollback

Restore captured display names and the prior configuration, republish routes and
rebuild the rendering host as a coordinated operation. Review/remove or reverse
redirects to avoid loops. Do not assume deleting the local patch file reverses an
already deployed environment. No item or language-version deletion is needed.

## Sources

- [Customize page URLs](https://doc.sitecore.com/sai/en/developers/sitecoreai/development/customize-page-urls.html)
- [Localization cookbook and original XML](https://developers.sitecore.com/learn/accelerate/sitecoreai/implementation/information-architecture/localization)
- [Preview versus Delivery URL behaviour](https://doc.sitecore.com/sai/en/developers/sitecoreai/experience-edge/experience-edge-apis/differences-between-the-preview-and-the-delivery-graphql-apis.html)

The original cookbook XML preserves camel-case configuration names. Some extracted
documentation snippets lowercase them; XML configuration is case-sensitive.
