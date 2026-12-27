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
|2|KNX|cdn.simpleicons.org/knx → favicon|icon-only substitute|Awaiting approved; wrong candidate excluded|
|3|Crestron|cdn.simpleicons.org/crestron → favicon|icon-only substitute|Awaiting approved; wrong candidate excluded|
|4|Lutron|cdn.simpleicons.org/lutron → favicon|icon-only|Awaiting approved|
|5|Control4|cdn.simpleicons.org/control4 → favicon|icon-only|Awaiting approved; wrong candidate excluded|
|6|Hikvision|cdn.simpleicons.org/hikvision → favicon|icon-only|Awaiting approved|
|7|Dahua|cdn.simpleicons.org/dahua → favicon|icon-only|Awaiting approved|
|8|Bosch|cdn.simpleicons.org/bosch → favicon|dark mark|Awaiting approved|
|9|Honeywell|cdn.simpleicons.org/honeywell → favicon|icon-only|Awaiting approved|
|10|Cisco|cdn.simpleicons.org/cisco → favicon|icon-only|Awaiting approved|
|11|Aruba|cdn.simpleicons.org/aruba → favicon|icon-only|Awaiting approved|
|12|Legrand|cdn.simpleicons.org/legrand → favicon|icon-only|Awaiting approved; wrong candidate excluded|
|13|Schneider Electric|cdn.simpleicons.org/schneiderelectric → favicon|icon-only|Awaiting approved|
|14|ABB|cdn.simpleicons.org/abb → favicon|icon-only|Awaiting approved|
|15|Siemens|cdn.simpleicons.org/siemens → favicon|icon-only|Awaiting approved|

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
|25|Voith|cdn.simpleicons.org/voith/102a43 (+ invert fallback script)|near-invisible dark / inverted|Invert removed, neutral backing; awaiting approved, wrong candidate excluded|
|26|Furuno|cdn.simpleicons.org/furuno/102a43 (+ invert fallback)|near-invisible dark / inverted|Invert removed, neutral backing; awaiting|
|27|MAN B&W|synthetic text SVG (JS-injected)|fabricated wordmark|Awaiting approved; do not treat as master|
|28|Niigata|synthetic text SVG (JS-injected)|fabricated wordmark|Awaiting approved|
|29|Deutz|Wikimedia thumb PNG (JS-injected)|dark on navy|Neutral backing; awaiting|
|30|John Deere|cdn.simpleicons.org/johndeere (JS-injected)|icon-only|Awaiting approved|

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
