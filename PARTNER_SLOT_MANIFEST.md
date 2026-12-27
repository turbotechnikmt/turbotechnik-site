# Partner slot manifest — issue #10 contrast/placement draft

Base: `main` a9228f21cc0b6019e7622180d360e3e30aa31ace. Draft only: no merge/deploy/publish.
Approved masters: private `ips-egy-profile` PR #7, branch `assets/shared-transparent-logos`,
`assets/logos/partners/review/<brand>/<brand>.svg`, register `PARTNER_LOGO_REGISTER.csv`.
9 full PASS verified in register: Axis, Suprema, Interra Technology, Audio-Technica,
Dante, Audac (ASSET PASS) + theben, Arthur Holm, Symetrix (native verified, derived PASS).
Exact SVG bytes copied unchanged (Axis blob e4d4f53d…, Interra blob 41ff1b44… match register).
No recolour / invert / redraw / filter. Wrong Crestron/KNX/Voith/Legrand/Control4
candidates were NOT used. Axis is first in the group AV row.

## Fix applied (CSS, end-of-body `#partner-contrast-placement-fix` on index/smartcloud/turbotechnik)
- Before: Marine tiles transparent/dark on navy (dark marks near-invisible, Voith/Furuno
  `partner-light` global invert), AV tiles glossy white, inconsistent sizes, img forced
  112x54 / 104x36 (under-scaled, distorted optical weight), 3D drop-shadow/rotate.
- After: one neutral light backing `#f2f5f7`, 1px `#cfd9e0` border, flat shadow, for every
  Marine + AV/automation tile; uniform 148x92px tile (mobile calc(33.333%-10px), min 96px, 84px high);
  logo `max-width:118px; max-height:48px` (mobile 88x42), `object-fit:contain`, aspect preserved;
  `filter:none` incl. removing the `partner-light` invert; no hover transform.

## Group page (`index.html`) — 30 slots
### AV & Automation (15) — JS converts text chips to Simple Icons, favicon fallback
| # | Slot | Current source | Contrast issue | Status |
|---|------|---------------|----------------|--------|
|1|Axis|**approved exact `assets/partners/axis.svg` (new, first)**|black/red/yellow, light-bg only per register|INTEGRATED|
|2|KNX|brand-name-only (converter removed)|Awaiting approved; wrong candidate excluded|
|3|Crestron|brand-name-only (converter removed)|icon-only substitute|Awaiting approved; wrong candidate excluded|
|4|Lutron|brand-name-only (converter removed)|icon-only|Awaiting approved|
|5|Control4|brand-name-only (converter removed)|icon-only|Awaiting approved; wrong candidate excluded|
|6|Hikvision|brand-name-only (converter removed)|icon-only|Awaiting approved|
|7|Dahua|brand-name-only (converter removed)|icon-only|Awaiting approved|
|8|Bosch|brand-name-only (converter removed)|dark mark|Awaiting approved|
|9|Honeywell|brand-name-only (converter removed)|icon-only|Awaiting approved|
|10|Cisco|brand-name-only (converter removed)|icon-only|Awaiting approved|
|11|Aruba|brand-name-only (converter removed)|icon-only|Awaiting approved|
|12|Legrand|brand-name-only (converter removed)|icon-only|Awaiting approved; wrong candidate excluded|
|13|Schneider Electric|brand-name-only (converter removed)|icon-only|Awaiting approved|
|14|ABB|brand-name-only (converter removed)|icon-only|Awaiting approved|
|15|Siemens|brand-name-only (converter removed)|icon-only|Awaiting approved|

### Marine (15) — external/synthetic, dark marks were on transparent navy tiles
| # | Slot | Current source | Contrast issue | Status |
|---|------|---------------|----------------|--------|
|16|Yanmar|Wikimedia Special:FilePath SVG|dark/red on navy|Neutral backing now; awaiting approved|
|17|Cummins|Wikimedia|dark on navy|Neutral backing; awaiting|
|18|Caterpillar|Wikimedia|dark/yellow on navy|Neutral backing; awaiting|
|19|MTU|Wikimedia|dark on navy|Neutral backing; awaiting|
|20|Rolls-Royce|Wikimedia|dark on navy|Neutral backing; awaiting|
|21|Mitsubishi|Wikimedia|red/dark on navy|Neutral backing; awaiting|
|22|Volvo Penta|Wikimedia|dark blue on navy|Neutral backing; awaiting|
|23|Perkins|Wikimedia|dark on navy|Neutral backing; awaiting|
|24|Wärtsilä|Wikimedia|dark on navy|Neutral backing; awaiting|
|25|Voith|brand-name-only (converter removed) (+ invert fallback script)|near-invisible dark / inverted|Invert removed, neutral backing; awaiting approved, wrong candidate excluded|
|26|Furuno|brand-name-only (converter removed) (+ invert fallback)|near-invisible dark / inverted|Invert removed, neutral backing; awaiting|
|27|MAN B&W|brand-name-only (synthetic removed)|Awaiting approved; do not treat as master|
|28|Niigata|brand-name-only (synthetic removed)|Awaiting approved|
|29|Deutz|Wikimedia thumb PNG (JS-injected)|dark on navy|Neutral backing; awaiting|
|30|John Deere|brand-name-only (converter removed) (JS-injected)|icon-only|Awaiting approved|

## Company pages
- `smartcloud.html`: existing slots only, no new brand claims. Integrated exact approved
  assets: theben (Certifications wall), Arthur Holm, Suprema (red light variant #A42444),
  Interra Technology, Dante, Audio-Technica (black, light-only), Audac, Symetrix (Partners wall).
  Remaining certification slots (KNX Partner, Control4, VIMAR, Schneider Electric, Crestron,
  Extron Certified) and remaining partner slots keep the current Simple Icons/favicon
  converter source on the same neutral tile, awaiting approved masters / entitlement evidence.
  Crestron/KNX/Control4 wrong candidates not used.
- `turbotechnik.html`: Marine wall (Yanmar…Wärtsilä Wikimedia + JS-injected Voith Wikimedia)
  gets the same neutral backing/uniform tile, invert/filter removed. No approved marine
  master exists in the 9 PASS set, so no asset swap there; all awaiting approved masters.

## Evidence / verification
- Static: exact-asset blob SHAs for Axis/Interra match register; all 9 SVGs contain no
  `<image>`, `<script>` or base64 raster; tile/img CSS values above are the after-state.
- Screenshots 375/390/430/desktop: NOT captured — no Chromium/Firefox/Playwright in this
  environment. Dot/QA must screenshot the draft preview at those widths before any release.
- Phased release: only QA-passed batches; this draft is batch 1 (contrast + 9 exact assets).

## Dot blocker fix (expedited preview batch, head 924598c -> this commit)
- AV/automation converter removed on index + smartcloud: no Simple Icons, no
  Google favicon fallback masquerading as a logo. The 14 remaining group AV
  slots (KNX, Crestron, Lutron, Control4, Hikvision, Dahua, Bosch, Honeywell,
  Cisco, Aruba, Legrand, Schneider Electric, ABB, Siemens) and unapproved
  Smart Cloud certification/partner slots now show the clean brand name only
  (`data-logo-pending="approved-master"`) on the neutral tile. Axis approved
  exact asset and all 8 Smart Cloud approved exact assets unchanged.
- Synthetic marine wordmarks removed: MAN B&W and Niigata are clean
  brand-name-only slots; John Deere remote Simple Icon also replaced by
  brand-name-only. Deutz keeps existing authentic Wikimedia mark; Voith/Furuno
  keep authentic Wikimedia marks with the `partner-light` invert class/rule
  removed (filter:none on neutral backing). All 30 group slots, labels, order
  and mailto links preserved; no new brand claims, no endorsement implied.
- `.sc-certs>span` added to the neutral-tile selectors so certification
  name-only slots match partner tiles.
- Phased live preview: publish only after Dot GO for this batch; screenshots
  375/390/430/desktop + computed tile/currentSrc/link-count still required
  from browser QA (generic executor has no live browser). Rollback = prior
  head 924598c / main a9228f21. No merge/deploy in this commit.
