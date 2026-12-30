# Public short programme previews

The static /p/SF-…/ pages contain initial Open Graph/Twitter metadata from public programme fields only. They are noindex, contain no prices or customer/household data, and open the existing canonical live programme route. Original trip URLs, catalogue data, APK and signing pipeline are untouched. A generic branded picture is intentional and marked as not a hotel photograph; the four audited no-price trip cards are reused only while the identity fields still match.

Rebuild against the exact reviewed bundled feed:
```
node tools/generate-trip-previews.cjs --feed umrah-catalogue/web-r1/data.js --root .
node tools/generate-trip-previews.cjs --feed umrah-catalogue/web-r1/data.js --root . --write
```
The first command is a dry run. For the separate signed-catalogue pipeline use the exact independently verified and decoded public schema-1 feed JSON after signature verification, not a raw envelope, draft, credentials or private source. The generator does not fetch, verify signatures, publish, or change any source feed. Review the resulting diff and publish generated `p/` pages and `trip-preview-index204.js` together with the approved release. Old short pages are kept when rows disappear; conflicting aliases fail rather than overwrite another programme. The existing pages/links are not deleted.

If a new programme or changed identity becomes live before these static previews are regenerated, the customer gets the existing query URL instead of an incorrect/stale metadata link. Price-only changes keep the same preview because no prices are in it. Existing approved UTM campaigns keep their existing links and allowlist; new short programme-only links have no query string. Explicit household-selection links remain as before; the Android bridge still uses its existing compatible query route. No attempt is made to change or bypass platform URL permissions.

A static site cannot auto-generate per-programme OG HTML at request time. This generator therefore must be rerun on reviewed new/changed programme identities as part of the existing release process; it does not silently take over signed publication. Social apps may cache old previews and differ in JS redirect behavior, so actual third-party preview appearance may require cache refresh after deployment.