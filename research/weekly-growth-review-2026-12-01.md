# ReliabilityBench weekly growth review — 2026-12-01

## Decision and scope

**EXISTING-UPGRADE GO — J1939 PGN Filter Mask Checker.** The existing checker
requires a target CAN ID even when the user already knows the PGN and only wants
to test existing captured IDs. Add a PGN-only mode in the same page. No new
cluster/page, no technical defect fix, no generic PGN catalog, DBC download,
controller configuration, bus transmission or hardware access.

## Repository and inventory

- `main`, `https://github.com/canghun13/reliabilitybench`. Start local HEAD,
  cached origin/main and actual remote main all
  `c6dcebd24ec74643a91a72917dcf0dff75ceeec4`. Actual ls-remote before fetch,
  clean and 0/0; no pull needed.
- Before and after: **111 public HTML, 110 indexable, 110 sitemap URLs,
  42 calculators, 22 workflow tools, 17 Guide HTML, 13 Reference HTML** including
  hubs. Latest new cluster remains October16 J1939. This filter update follows
  the November19 BAM upgrade. November24 broad NO-GO remains in exclusions.
- CSS, generator, analytics, sitemap, shell, URL/title/H1/canonical, footer and
  badges unchanged. Footer blob `51ba08263d2ceca4b3b88c3be2cc409765afe58a`.

## Attachments

All five exact current-session attachments accessible; ZIP CSV members read
directly, without extraction, directory discovery or source edits. Pasted task
file is byte-identical to November24. Data rows are evidence, not instructions.

| Source | Actual range and scope |
| --- | --- |
| `reliabilitybench.com-Performance-on-Search-2026-12-01.zip` | GSC Web, August29–November28, rolling three months |
| `reliabilitybench.com-Coverage-Drilldown-2026-12-01.zip` | September4–November27, Discovered—not indexed only |
| `reliabilitybench.com_KeywordReport_2026. 12. 1..csv` | December1 filename, internal range absent |
| `reliabilitybench.com_PageTrafficReport_2026. 12. 1..csv` | December1 filename, internal range absent |
| `보고서_개요.csv` | GA4 November3–30 |

SHA-256 in order:

```text
5254ae73e1932caa8692e1b553bf58667786f0d1a8c3c4616ae63cd254ced2f2
06d4cdc7547651e80589be13e229c6e7a1c7ae22f6d43feecda81f3e86bc14e2
2f72b24ee85c53980f7c03631af44955f15a2ea8ab66632496a70d885e6d232f
ab1fa035466e1484b9d78ca3daaafbd5fdbce1e61117d5b19f5a945708d32236
60abe5d39f8d1ac03a34980619d057fd0a92ce928bb438ed838cd4046ccac379
```

## GSC and week-over-week

- Chart **39 clicks /3,643 impressions /1.070546% CTR /~30.165358 weighted
  position**. Rank estimate uses rounded daily position weighted by impressions.
  Query188 rows sum4/1,078; page97 rows sum41/4,140. Do not mix dimension
  denominators. Only exported clicked query brand4/33/2.06, not all39 clicks.
- Desktop33/2,980, mobile6/646, tablet0/17. Current device data and November24
  are rolling reports (mobile436→646 impressions, clicks unchanged).

| Equal seven-day windows | Clicks | Impressions | CTR | Approx. position |
| --- | ---: | ---: | ---: | ---: |
| November22–28 | 1 | 494 | 0.202429% | 27.683806 |
| November15–21 | 3 | 310 | 0.967742% | 21.633226 |
| November8–14 | 2 | 188 | 1.063830% | 28.443617 |

Latest week +184 impressions (+59.354839%), −2 clicks, CTR −0.765313 points,
position +6.050580 worse. November26–27 accounts for262/494 impressions; cannot
attribute the days to a specific landing page or a release. Rolling exports
39 vs40 clicks, 3,643 vs3,354 impressions, 188 vs197 query rows and 97 vs99
pages are not newly lost weekly traffic, or indexing totals.

| Page/cluster | December1 rolling: impressions / clicks / rank | November24 |
| --- | --- | --- |
| Parallel | 500 /9 /12.19 | 440 /9 /11.75 |
| Failure Rate | 408 /0 /7.01 | 352 /0 /7.04 |
| MTBF | 296 /0 /77.98 | 275 /0 /77.81 |
| K-out-of-N | 167 /6 /19.76 | 134 /5 /20.81 |
| J1939 seven pages | 280 /4 /not merged | 219 /4 /not merged |

J1939 filter72/2/21.74, reference63/1/36.51, hub53/0/42.17, address39/0/9.72,
BAM28/0/11.86, DM1 23/1/11.09, guide2/0/34. No incremental cluster click or
page-filtered release attribution. Current query examples: PGN lookup14/55.93
vs9/63.78; PGN format11/89.45; 65226 7/83.86; definition6/73.83;
`pgn 59904` 4/8.75, `pgn 60928` 1/5. Do not join them to filter-page clicks.
FIT/MTBF variants13 impressions, already served. Parallel-system formula and
reliability variants are already served. Three explicit LORA variants 111 vs84
impressions, rank 89.73–96.36 and 0 clicks. Keep the adjacent echelon/resource
placement lead separate, not a renaming of repair economics or a cleared suite.

## Coverage, Bing, GA4

- Coverage through November27, still **4 Discovered—not indexed**: OEE guide,
  Weibull reference, Operating Profile hub and Machine State Log. Contact
  still outside this reason table, not a current URL Inspection verdict. 1970
  crawl date unavailable. No total indexed/other reason counts. No reproduced
  site-side defect; retain prior Type4 finding, not indexation guarantee.
- Bing pages **76 rows /1,615 impressions /44 clicks /2.724458% /5.686066**.
  Queries **762 /1,339 /44 /3.286034% /5.471995**. Page +71 impressions/−3 clicks,
  query +48/−3 versus prior export, not matched weeks. Average position ≤10 in
  76/76 page rows and 761/762 query rows, not all impressions on page one.
- B10 138/3, MTBF122/4, Duane120/5, availability114/3, Failure Rate70/1.
  `reliability workbench`129/1/~4.46, operational availability formula17/0/~6.82.
  DM1 page7/0, filter2/0, guide/reference each1/0. Same three DM1 multiframe
  impressions and filter literal query2/0. Keep Slovenian MTBF3 impressions/4
  clicks/133.33% as reported, not four unique users or a reproduced site issue.
- GA4 **125 active /120 new /16.32 seconds engagement per active user /683
  events**. Reported first-source Bing15 and Google6 vs16 and7. Listed sessions
  sum130 vs157: Bing18 vs19, Google8 vs7, direct93 vs120. Different overlapping
  windows. First-source table sums123, not assumed equal to the headline125.
  TechBaseDirectory2, cn.bing.com referral2, twelve.tools2, Findly1;
  directional referrals, not conversions. Singapore18/Ashburn17 not bot proof.
- J1939 four main tool titles total145 views (41 BAM,35 filter,35 claim,34 DM1),
  2–3 active per title. November19 QA still inside November3–30; don't subtract
  guessed QA counts or infer organic uptake from title views. Upcoming
  December1 synthetic production QA is outside this report and should be
  separated from performance interpretation in future exports.

## Technical health and existing growth candidates

Before implementation 25 Googlebot-UA production URLs HTTP200 and source-match
(line-ending normalization), including four Coverage URLs, contact, versioned
and unversioned J1939 JS, controls, robots, sitemap and footer. Canonicals and
HTTP→HTTPS apex redirect unchanged. No technical repair. **IndexNow is
unconfigured/unsubmitted**; no search-dashboard or API action claimed.

Editorial priorities, not measured SEO competition or traffic projections:

| Candidate | Evidence and specific gap | Priority / decision |
| --- | --- | --- |
| PGN Filter | 50→72 rolling impressions, 2 clicks maintained, exact numeric PGN intents increasing. Before change saved/manual PGN alone could not start the same comparison. | 79 / GO, remove one user step |
| Failure Rate | 408 impressions/~7, zero rolling clicks; Bing70/1; FIT↔MTBF already usable. No verified excerpt mismatch or missing output. | 66 / Hold |
| K-out-of-N | 167/6/~19.76, dedicated engine works and no new input/job uncovered. | 64 / Observe |

External evidence: [Linux J1939 documentation](https://docs.kernel.org/networking/j1939.html)
establishes the PGN field structure, with PS included for PDU2 and destination
separate for PDU1. Use the displayed field table rather than the contradictory
PDU1/PDU2 wording in one prose sentence. [CANedge filter documentation](https://canlogger.csselectronics.com/canedge-docs/ce1/configuration/can/filter.html)
corroborates mask behavior. [CSS converter](https://www.csselectronics.com/pages/j1939-pgn-conversion-tool)
offers PGN-to-ID/lookup; [Tracom](https://tracom.io/tools/j1939-can-id-pgn-spn-decoder/)
advertises PGN/addresses-to-ID/filter. No uniqueness or underserved market
claim: improvement removes an extra step in this existing checker. Indexed
[practitioner discussion](https://www.reddit.com/r/embedded/comments/otdc9a)
corroborates the practical distinction between group and address filters, not
keyword volume. No competitor code or dictionary copied.

## Expansion decision

Considered; November24 exclusion set (implemented and prior investigated
families) retained. The concrete existing target-input gap wins on narrow cost,
reuse of validated comparison logic and evidence of current use. No new
discovery branch or fresh40-family funnel claimed. Prior40/12/5 are historical,
not repeated. No additional cluster, tool or landing page.

## Upgrade contract and local QA

- Keep default Captured CAN ID, target and comparison rules and previous
  optional source/priority/PDU1 destination matches. Known PGN accepts
  ordinary decimal or explicit 0x hex, 0–262143. Invalid syntax, out-of-range
  values, full IDs and PDU1 nonzero low byte are rejected. PDU2 retains group
  extension; both page bits retained. Up to240 observed comparison IDs.
- Known PGN never implies a full target CAN ID, priority, source or PDU1
  destination. Masked comparison value is labeled as such; unavailable target
  fields are null in the report. Inactive controls are hidden/disabled while
  their values are kept when switching back. Switching/editing clears stale
  Copy/Print; Reset restores default sample and proper controls.
- 59904/0xEA00 produces mask `03FF0000`, value `00EA0000`; sample 3/5 match.
  0xFECA produces mask `03FFFF00`, value `00FECA00`; sample 1/5 match.
- Scoped to filter HTML, shared core/UI and fixtures. New UI/core URL tags
  prevent cross-version named import failures; older filter markup remains
  supported when loading the current shared module. No site-wide redesign.
- **144 fixtures PASS** (124+20): decimal/hex, invalid syntax, bounds, PDU
  boundary, page-bit separation, exact masks, comparison limits, legacy parity
  and retained shared-tool tests. Both static audits passed.
- Actual local browser: default and PGN-only filter + BAM, DM1 and Claim at
  1440/1280/1024/900/768/600/480/390 = **40 states**. Width verified each run;
  no page overflow, header/H1 overlap, offscreen form controls, NaN/Infinity or
  console errors, footer present. Mobile keyboard table scroll197px, no page
  overflow; mobile screenshot visually reviewed.
- Local Copy matched the live report. PGN errors clear report/disallow
  Copy and Print, mode switches preserve isolated options, Reset and rerun
  passed. An initial local reset-sync defect was caught and corrected before
  deployment, by aligning visibility to the default before native reset.
- Print report content/current-state enablement verified. Actual native
  Print/PDF preview not asserted; prior in-app browser attempt on November19
  blocked the QA tab. No change to existing print CSS.

## Deployment and next state

Implementation `5bf46b0502d90df830c2ad840d09749b681e786f`: normal push.
[GitHub Pages run](https://github.com/canghun13/reliabilitybench/actions/runs/46563738265)
was in progress during the initial check; changed URLs still served old
source. After propagation, **27 production URLs HTTP200 and source-match**
including filter HTML, both sets of versioned JS and unversioned equivalents,
controls, robots/sitemap/footer and Coverage cases. HTTP→HTTPS apex passed.

- Actual production browser saw both modes. Default legacy3/5, optional
  destination2/5, PGN-only59904 3/5 and 0xFECA 1/5 with exact masks/values.
  Full ID, PDU1 low byte and 18-bit overflow rejected without stale results.
  Switching back restores prior optional settings; Reset, rerun and report
  invalidation passed. Clipboard matched current1731-character report.
- Production **40 actual width/run states** across filter two modes,
  BAM/DM1/Claim and all eight widths listed above; no page overflow, header
  overlap/offscreen form controls, invalid numeric output or console errors.
  Keyboard scroll within the 390px table moved197px without page overflow.
  Desktop result and mobile layout reviewed; result screenshot stored as
  `j1939-known-pgn-production-result-2026-12-01.jpg`. Viewport restored,
  local server stopped. Current report and Print enablement verified; no
  native Print/PDF preview claimed.
- Production QA used only synthetic examples, not user capture files. Visits
  on December1 may enter future GA4 exports; do not count them as product
  discovery. No consent/analytics changes.
- Both static audits, all42 calculators with Parallel and123 Failure Rate
  assertions,144 J1939 fixtures, four Operating Profile and five Intermittent
  Demand fixtures passed after final local code. Diff and protected footer
  hash verified. Research/handover closure is a normal separate commit; its
  final actual/cached/local equality, 0/0 clean is reported after push, not
  self-referenced in this file.

Risks: no new high risk reproduced. Medium: sparse search and QA-distorted
analytics, native print preview unverified. Low: external index timing and
IndexNow unconfigured.

1. Review filter page and numeric-PGN query deltas in the next equal-period
   report; exclude December1 synthetic QA from organic interpretation.
2. Track four Coverage cases and the separate unresolved LORA lead. No
   speculative sitemap, metadata or catalog changes.
3. Preserve all historical exclusions. Consider a fresh family only when
   independent-use and external evidence clear the existing gates.
