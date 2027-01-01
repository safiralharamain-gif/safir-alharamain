# Safir pre-release regression checks

Run the relevant scenarios before publishing any UI or logic change, and the full battery before a multi-feature release:

```sh
python tools/safir-regression293.py --chrome /path/to/chrome-headless-shell --scenario all
```

Requires Python Playwright and a local Chromium/Chrome for Testing executable. No credentials or external network writes are used. The browser routes safiralharamain.com requests to **this exact checkout**, provides an empty control-manifest fixture, aborts all other network routes, and uses isolated guest browser contexts. It deliberately does not submit a real comment, WhatsApp message, booking, payment, login, or personal data. This is browser regression testing, not evidence of a physical Android handset or a live backend account.

Scenarios:
- **cards**: current programme cards at four content widths on 390/1440 viewports, all four visible labels, correct comment subject, same existing share handler, favorites/compare and detail room/price.
- **rooms**: search → previously reported double/one-adult case, exact valid private rooms, original two-adult 120k group budget after removal of the room facet, exact adult installment, known child / unknown infant, unavailable fifth-bed fixture.
- **search**: all announced budget matches shown including incomplete-price group, Arabic program reference, exact previously reported natural-language spouse request, isolated dynamically reviewed child/infant and installment record with changed terms.
- **share**: mock Android Web Share only; open real card action, render original image (at least 1080px), validate programme number/price/caption, capture a file AND matching text in the local fixture without actual share.
- **domestic**: exact previously reported Siwa search → 3 adults/triple/23,250 EGP and inquiry enabled, all active domestic card labels and geometry, correct comment target and local toggles, phone format normalization.

The original January 2027 audit reproduction uses public programme IDs alex415_101_0, asl1448_13_jan21 and dom-kadmar1247-siwa-shali-20270125 with their reviewed current data. When a programme expires or its verified price changes, do not treat a stale fixture as evidence of an application bug. Replace the historical-case fixture with a **real approved equivalent programme and explicitly verified expected values**, or retain an isolated historical test snapshot and use current data for the general invariant checks. Never weaken the invariant to hide an actual failure.

Check the reproducible pack sources too: `python tools/safir-startup239.py --check` and `python tools/build-safir-packs251.py --check`.

A failed scenario must be investigated and fixed or explicitly identified as a stale data-specific fixture before release. Also verify the exact production deployment hash, validate actual low-end Android device when available, and run authenticated scenarios separately under the existing permissions.

R294: the price and room basis share one high-contrast artwork panel; the cards scenario also checks panel bounds, price, and action overlap. Run `--scenario reload --old-ref HEAD` before release to exercise a real version-triggered reload with a 2-person EGP 120,000 group budget (no real account or network writes). After release the test simulates the previous marker when the baseline matches the current marker.

R295: `--scenario compare` checks four real catalogue offers, fifth replacement/cancel, adult totals and group-budget recommendation (EGP 120,000, 2 vs 5 adults), invalid private occupancy, local page refresh preserving the group, and an explicit shared comparison that does not expose the recipient’s prior budget or alter their cart. The card scenario also checks the enlarged artwork type.
