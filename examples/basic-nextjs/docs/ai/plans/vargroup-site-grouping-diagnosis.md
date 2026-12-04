# Site Grouping conflict after duplication

Initial read-only diagnosis, 2026-12-04: the user reports duplicating Italy to
create Intranet. Subsequently, the user approved changing only Intranet's
StartItem. That field has now been updated and read-back verified; no other
fields, moves, deletions, publication, serialized items or runtime code changes.

## Confirmed observations

- The original Italy grouping `{30ACB401-5048-4901-8DB7-FD6B84A2D7AA}` remains at
  `/sitecore/content/main/main-website/Settings/Site Grouping/main-website`.
  Its serialized definition also uses this path; no evidence of a repository move.
- Italy also contains `Copy of main-website`, grouping ID
  `{5EBAF8EF-713B-46DB-9DBD-B17D40B90118}`. Both definitions have
  `SiteName=main-website` and start at Italy Home
  `{E2124310-F817-4644-8671-BFF8E72B66D7}`. Preview URL generation also reports
  the derived site name `main-website-1`, so this duplication needs reconciliation.
- Intranet exists at `/sitecore/content/main/vargroup-intranet`, site ID
  `{A6E37997-6F54-4E5E-914B-1B3A4120DF35}`.
- Its grouping is a different item:
  `/sitecore/content/main/vargroup-intranet/Settings/Site Grouping/main-website`,
  ID `{85632D4E-7840-4E29-AAEA-160A6633DF40}`.
  The copied item name is not its internal site name: `SiteName=intranet`.
- At diagnosis, its `StartItem` pointed at Italy Home. The approved repair now
  points it at Intranet's own Home `{F39CB4F3-FFEE-4D56-8B56-A7039E21F420}`.
- Authored Intranet hostname is `intranet.vargroup.vercel.app`, but published
  discovery still gives both `intranet` and `main-website` the hostname
  `*|vargroup.vercel.app`, with Intranet listed first.
- Replaying that published metadata through the installed SDK SiteResolver
  selects `intranet` for `vargroup.vercel.app`. A simulation changing only
  Intranet to its currently authored hostname selects `main-website`.
  This simulation did not change any live data.
- Italy Home still resolves directly through published Edge for site
  `main-website` in both it-IT and en. The public domain returns 404 because
  of the conflicting published host binding; the app supports only Italy/Spain.
- Spain's /Noticias, /busqueda and their English routes return 200 with correct
  document languages and canonicals. Search language round trips passed at
  320/1440 px. Noticias browser checks timed out after navigating to English;
  this remains an independent, unisolated issue, not a proven Site Grouping effect.
- Spain /sitemap.xml and legacy Spanish /Articles and /Search return 404.

## Channels screenshot identity check

The user's `Screenshot 2026-12-04 121319.png` shows the title **VarGroup Intranet**,
but the browser URL contains site ID
`{C963AFD4-7293-485C-AE50-266B5C8E6753}`. Fresh reads resolve that ID to
`/sitecore/content/main/main-website` (original Italy), whose two host entries
exactly match the screenshot: Italian with the Italy hostname, and English with
wildcard only.

The duplicated Intranet is a different root ID,
`{A6E37997-6F54-4E5E-914B-1B3A4120DF35}`, at
`/sitecore/content/main/vargroup-intranet`. Fresh reads show only one grouping
there, and its corrected StartItem still points to its own Home.

The follow-up `Screenshot 2026-12-04 122118.png` shows **VarGroup Italy**
with the single `intranet` host and `intranet.vargroup.vercel.app`. Thus the
two visible property titles are crossed relative to their host configurations.
The screenshot does not include the browser URL, so its root-ID association
is inferred from the matching host row rather than directly read from that image.

Preview reads of both root items in en and it-IT return their system names as
displayName (`main-website` and `vargroup-intranet`), with no authored
`__Display name` value. Do not edit that CMS field to repair the Channels titles.
Official documentation distinguishes General **Name** from **System name**:
the intended UI-name mapping is main-website → VarGroup Italy and
vargroup-intranet → VarGroup Intranet. Check System name in General before changing
only Name; do not rename system names, swap hosts or move content.

The historical cause of the crossed titles is not established. The approved
StartItem change never removed or consolidated Italy's two definitions.
No title changes or additional CMS writes have been performed.
Evidence: the two supplied screenshots and `site-grouping-screen-identity.json`.
General-settings reference:
https://doc.sitecore.com/sai/en/users/sitecoreai/build-digital-experiences/create-and-manage-sites/manage-sites.html#manage-sites

## Latest state after user corrections

At 2026-12-04T11:29:49.404Z, fresh item and Preview reads confirm Italy now has
only its original grouping `{30ACB401-5048-4901-8DB7-FD6B84A2D7AA}`, with
`SiteName=main-website`, Italian default language, target
`vargroup.vercel.app` and the original Italy Home. The copy
`{5EBAF8EF-713B-46DB-9DBD-B17D40B90118}` is absent by ID, exact path and direct
Preview query; a refreshed parent listing also has only one entry. These were
external/user corrections, not additional assistant mutations.

The user also reports correcting the crossed visible titles. Intranet's
previously repaired StartItem remains correct.

**Publication subsequently verified at 2026-12-04T11:34:31.185Z:** live discovery
now resolves `vargroup.vercel.app` to `main-website` and Spain to
`vargroup-spain`; the conflicting published Intranet binding is gone.
Live discovery currently lists only these two sites, so do not claim that
Intranet hostname discovery or a public Intranet frontend is fully configured.
Direct published layout queries for `intranet` nevertheless return its own Home
in both it-IT and en, verifying the approved StartItem correction in delivery.

**Recovery verified at 2026-12-04T11:41:21.497Z after the user's redeploy.**
Italy / and /en now return 200 with it-IT/en and the correct canonicals. All eight
HTTP checks pass across both markets, including Spanish Noticias/busqueda and
their English routes. No runtime source change was needed.

Eight browser round trips also pass at 1440/320 px on both Home pages,
Noticias and busqueda, with no page errors. The earlier Noticias timeout was
waiting for an initial #content fragment that the page removes before the
language selector is used. The selector preserves the URL suffix present at
click time. Investigate initial page fragment removal separately; the existing
`src/lib/search-ui/useUrlMirror.ts` rebuilds pathname/query without a hash, but
no fix was applied in this recovery task.

This closes the Italy/Spain host-resolution incident. Public Intranet setup,
About translated slugs, sitemap/legacy redirects and interactive Pages checks
remain separate. Latest evidence: `site-grouping-recovery-verification.json`,
`market-recovery-browser.json` and `market-recovery-pending-checks.json`.
Evidence: `site-grouping-current-item-check.json` and
`site-grouping-after-user-consolidation.json`.

## Bounded repair history

1. User approved correcting only Intranet grouping `StartItem` to its own Home
   `{F39CB4F3-FFEE-4D56-8B56-A7039E21F420}`.
   **Updated and verified at 2026-12-04T11:09:27.722Z**, version 1:
   only `StartItem` changed; grouping ID/path, all other fields and both Italy
   definitions are unchanged. No publication performed.
   Snapshot, mutation response and read-back are in `intranet-start-item-repair.json`.
2. User corrections are now verified: Italy retained its original serialized
   grouping ID with Italian settings; the extra definition is absent. The
   assistant did not delete or update either Italy definition.
3. User published and redeployed. Published discovery, page identity, public
   HTTP responses and language round trips have now been verified successfully.

Re-read all affected items before writing because the user is editing them.
Intranet hostname provisioning, analytics identifiers and adding Intranet to
the front-end market policy are separate work, not implied by this repair.

## Evidence

Gitignored under `docs/ai/demos/vargroup-es/`:

- `intranet-start-item-repair.json`: approved one-field repair and verification.
- `site-grouping-duplication-edge.json`: Preview/live discovery, direct Home
  resolution and SDK hostname replay.
- `localized-paths-authoring-verification.json`: localized routes and canonicals.
- `localized-paths-production-verification.json`: production regression checks.

## References

- [Experience Edge site-definition limitation](https://doc.sitecore.com/sai/en/developers/sitecoreai/experience-edge/limitations-and-restrictions-of-experience-edge.html#site-definition-resolution-limitation):
  multiple definitions sharing one start item are not supported by default.
- [Clone a site](https://doc.sitecore.com/sai/en/developers/sitecoreai/content-modeling-and-presentation/sitecoreai-for-developers/content-editor-items/sites/clone-a-site.html):
  the supported Clone Site script adjusts references for the new site.
