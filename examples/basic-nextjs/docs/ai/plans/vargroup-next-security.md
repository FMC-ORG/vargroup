# Var Group — bounded Next.js security patch

## Authorization and delivery scope

On 2026-12-04 the user authorized a separate Next.js security update and requested delivery to `main`. The established delivery convention also synchronizes `preview` atomically.

This change contains only the dependency manifests and this record. It does **not** contain the uncommitted Intranet component, routing, content/configuration or recovery-record changes from `vargroup-es-content`. Those changes were preserved in their original worktree without stashing or overwriting them.

A fresh published site-discovery read still listed Italy (`main-website`) and Spain (`vargroup-spain`), but not `intranet`. Shipping the pending Intranet market policy would fail the intentional required-site static-generation check when using published content. Therefore the security patch was prepared independently from `e2536e5`, on `security/next-16.4.6`, rather than treating an authoring/Preview build as deployment readiness.

No Sitecore item writes, publication, authoring deployment, Vercel configuration changes, workflow edits or serialized-item changes are part of this patch. A Git push is not proof of a completed Vercel deployment; verify the deployed build SHA separately.

## Diagnosis and fix

The existing production-build loop compiled and generated pages but exited with:

```text
Error [SecurityFatalError]: Your version of Next.js is affected by a known security vulnerability.
ERROR: "next:build" exited with 1.
```

The installed version was **16.4.2**, allowed by the former `^16.3.0` range. The npm audit response identified seven applicable Next.js advisories:

- [GHSA-mfr8-8qww-v76h](https://github.com/advisories/GHSA-mfr8-8qww-v76h)
- [GHSA-vc7v-qv4w-wrv8](https://github.com/advisories/GHSA-vc7v-qv4w-wrv8)
- [GHSA-7qx7-33qx-rqx2](https://github.com/advisories/GHSA-7qx7-33qx-rqx2)
- [GHSA-f3mh-rxg3-f5g2](https://github.com/advisories/GHSA-f3mh-rxg3-f5g2)
- [GHSA-pc58-hwjq-p385](https://github.com/advisories/GHSA-pc58-hwjq-p385)
- [GHSA-rhh4-g77r-r9qj](https://github.com/advisories/GHSA-rhh4-g77r-r9qj)
- [GHSA-vvgp-ww4w-46vf](https://github.com/advisories/GHSA-vvgp-ww4w-46vf)

Because this is an explicit version-advisory stop, the diagnostic loop is the real production build plus the registry's version-specific advisory response, not a synthetic component unit test or an unrelated code bisection. No vulnerability exploit test is claimed.

Changes:

- Pin `next` to **16.4.6**, a patch in the same 16.4 line; do not jump to the available 16.5 release.
- Align `eslint-config-next` to **16.4.6** and its Next ESLint plugin.
- Let npm regenerate `package-lock.json`; no hand editing, broad `npm audit fix`, security-check bypass, overrides or force install.
- Next's environment/SWC packages follow 16.4.6. npm also adds the ESLint plugin's required dependencies and optional Tailwind WASM dependency metadata; existing React, Sitecore SDK and Tailwind package versions are unchanged.
- The installed Sitecore SDK 2.4.1 accepts `next: ^16.2.0`; its React peer requirements are satisfied by the unchanged installed React/React DOM 19.3.1. Next 16.4.6 supports the project's Node 24 runtime.

## Verified against the isolated security change

| Check                                                    | Result                                                                                                                                                                      |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Clean `npm ci`                                           | Passed                                                                                                                                                                      |
| Version-specific npm security query for Next 16.4.6      | No applicable advisories returned at verification time                                                                                                                      |
| Post-change `npm audit --json`                           | No `next` or `eslint-config-next` entry; full audit is **not clean**, see below                                                                                             |
| `npm run build`, explicitly using published/live content | Exit 0; **31 static pages**; no `SecurityFatalError`                                                                                                                        |
| Full Jest suite                                          | **512 tests / 47 suites passed**                                                                                                                                            |
| `npm run type-check`                                     | Passed                                                                                                                                                                      |
| `npm run agents:check` and `npm run agents:validate`     | Passed; existing component-review warnings retained                                                                                                                         |
| Local production HTTP checks                             | **12 passed**: Italy/Spain Home languages, Spain News/Search/About in both languages, and two unsupported-language 404s                                                     |
| Local production browser checks                          | **8 passed**: Italy Home and Spain Home/News/Search at 320 and 1440 px, round-trip switching, document language, canonical, current query/hash preservation, no page errors |
| Global ESLint                                            | **Still fails**: 22 errors and 18 warnings, the same as the original configuration; comparison found no new error locations/rules                                           |

The local production test server was stopped. Verification used the normal production server and published content, not a layout fixture that substitutes component variants. It does not certify interactive Sitecore Pages or the unfinished Intranet presentation.

The existing Noticias initial-load hash removal remains separate: switcher assertions compare the suffix present at switch time, not one already removed by the page before switching.

## Remaining dependency audit

The full npm audit reports **29 affected dependency entries: 24 moderate, 4 high and 1 critical**. These are not 29 Next.js vulnerabilities and must not be described as a clean security audit.

The high/critical entries include `brace-expansion`, `cross-spawn`, `minimatch`, `ws` and `zod`. The critical `cross-spawn` advisories concern Windows command/argument injection; this record does not establish application exploitability. Several entries are transitive, and the proposed `zod` fix is a major-version change. Triage and remediation of these dependencies require a separate scoped follow-up; they were not silently changed as part of the Next.js patch.

## Evidence

Sanitized, gitignored execution evidence is retained in the original worktree under `docs/ai/demos/vargroup-intranet/security/`:

- `audit-before.json`, `audit-after.json`, `next-target-advisories.json`.
- `install.log`, `build-live.log`, `build-live-result.json`.
- `tests.log`, `checks.log`, `components.log` and corresponding result records.
- `lint-original.json`, `lint-security.json`, `lint-comparison.json`.
- `local-verification.json`, `server.log`, `verify-local.cjs`, `run-worktree.cjs`.

No credentials or environment files are copied into the delivery commit. Do not force-add the evidence directory.
