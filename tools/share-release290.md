# Reviewed share-art generation (R290)

This is a staging release helper, not a permission grant, company portal,
or automatic production deployment. The existing publisher must call it
**after** the exact public feed and choice have been approved, together with
the append-only program-number registry, and before its ordinary tested
publication. It never writes the feed, price, number ledger, auth, permissions,
or signs/pushes a release.

## Company design choice

The approved public offer may include:
`"designPhoto": "card-photos234/042.webp"`

The company UI must offer only the existing `SafirCardPhotos234` bank; the
draft choice has no effect on public data until the existing owner/company
review and approval workflow publishes that exact offer. Do not accept
arbitrary URLs, paths, a private upload, or company edits to public records
without the existing verified ownership and approval checks. The public
card uses this choice only if it is in the bank. The share pin includes a
nonempty choice, so an old image cannot masquerade as newly selected art.
Without a choice the existing stable assignment stays intact.

## Run in the staging checkout

```sh
python tools/prepare-share-release290.py \
  --chrome /path/to/chrome \
  --expected-feed-sha <SHA256-of-exact-approved-data.js>
```

The dry run uses a local isolated browser and no real account or live writes.
It verifies the program-number ledger, selects real existing prices, source
data, current photo, and verified company logo from Safir's existing logic.
The local fixture does not certify real stock, financial approval, or live
overrides. Unchanged approved artwork is preserved. Inspect planned changed
IDs; if the source is approved, add `--write-review-art` to stage just the
changed cards, current static preview routes, and exact preview-index pin.
Verify the generated changes and use the normal release/rollback process.

The helper must be connected to the actual owner-approved publishing
workflow before company users can publish without a developer. Do not
claim that integration is active until it is deployed and tested with
the existing company and owner permissions. No paid API is required.
