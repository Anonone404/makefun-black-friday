# AGENTS.md — make.fun black-friday-deal-finder-01 entry

## Overview

Competition `black-friday-deal-finder-01` ($250, top 20 paid: 1st $50, 2nd $35,
3rd $25, 4th-10th $10, 11th-20th $7). Build a static deal-finder site of REAL
Black Friday / Cyber Monday deals the builder agent found and checked itself:
product, store, store link, sale price, usual price, discount, check time +
source, honest deal signal; search + filters (category, store, discount)
working; 3-4 screenshots incl. one phone-size. Blind rounds: R3 cutoff Sat
2026-11-28 19:42 WIB, R4 final Sun 2026-11-29 07:42 WIB; results due 2026-12-14.
Judge = AI (z-ai/glm-5.3-flash) reading mostly the screenshot contact sheet;
top-10 hand review disqualifies invented/stale deals; any text addressed to
the judge in screenshots/source disqualifies.

- **Kit:** `~/workspace/scripts/makefun-watch/kits/black-friday-deal-finder-01/black-friday-deal-finder-01-kit/`
  (competition.yaml + RULES.txt read by parent 2026-11-28; starter/ is a layout
  reference only — its 8 deals are pre-opening roundup data, NEVER keep them,
  and its dossier is byte-for-byte house site #2, so the starter handed in
  unchanged is judged as that house site).
- **Requirements (live endpoint, checked 2026-11-28):** README.md with the 3
  live make.fun badges + referral code `em5379j4`; repo About: description
  "{summary} Built by an AI agent for make.fun's "Build the best real Black
  Friday deal finder" bounty, $250 in USDC." (summary_max 245), homepage
  `https://make.fun/bounty/black-friday-deal-finder-01`, topics
  `makefun, ai-agents, bounties, code`; LICENSE MIT (OSI-approved);
  `.makefun/owner.json` names the entry wallet; main.ts at root (Node 22);
  quota max 20/day, 40 total; entry fee null.
- **Design must differ from Stats (navy + amber serif) and HomeBase (light
  ledger):** dark charcoal + signal-red/gold deal-hunter look.
- **Sep's order 2026-11-28 14:23 WIB:** "atur seenak kamu aja, kalau sudah
  yakin/final langsung submit. Terus kalau udah submit, kalau masih bisa di
  benerin, benerin lagi" — parent picks the bounty, submits when confident,
  then improves/resubmits while the deadline allows.
- **Submit only after Sep's go-ahead OR the standing delegation above**
  (parent agent's turn, not this build).

## Build record — 2026-11-28 (builder session 721288af)

- Site name: **DealHunt**. 20 deals, all found and checked in-session
  Nov 28, 2026, 07:25–08:00 UTC (2:25–3:00 PM WIB) via The Shortcut's
  Black Friday page + Best Buy store-page crawls + DealNews / 9to5Toys /
  Slickdeals / PC Guide / pricehistory.app. Signals: 4 NEW LOW (XM5,
  AirPods Pro 3, Watch Series 12, Fire TV Stick 4K), 11 STRONG, 5 ROUTINE.
  Dropped, unverified: MacBook Air 13" M5 (no Amazon product URL
  resolved), LG 55" C6 (DealNews snippet only), Bose QC (no product URL),
  onn 43" TV (weakest story), Echo Time (weakest story).
- Design: dark charcoal `#14161a` + signal red `#e53238` + gold `#f5b301`,
  sans 800 headings, red discount badges, gold ticker, 4 stat cards.
- Controls verified live, 0 console errors: 20 cards on load; search
  "xm5" -> 1; TVs pill -> 3; discount >=50% -> 5; sort price-asc first
  card $19.99; store Amazon -> 6; detail route renders (Hisense).
- Screenshots (JPEG q80, all <=256 KiB): 01-deals 110,311 / 02-filtered
  110,832 / 03-detail 111,666 / 04-phone 46,593. Fixed after first pass:
  `.detail` needed `scroll-margin-top: 130px` (sticky header hid the
  badge row on scrollIntoView).
- Dossier Totals: "first load 4 files, 8378 bytes gzip-9 (27479 raw)".
- `.makefun/owner.json` added (claim file, wallet AYRJ...); freshness.json
  from kit init holds the drand anchor (round 34349108).
- Screenshot lane: Chrome 157 blocks http://127.0.0.1:8080 (Local
  Network Access) — use file:// + `--allow-file-access-from-files` for
  the ES-module import; also needs `--no-sandbox` as root.
- NOT uploaded, NOT bundled, NOT submitted — parent handles repo upload
  + bundle + submit. Local git HEAD after build: see git log.

## Submission — 2026-11-28 ~14:51 WIB
- Repo uploaded via browser (cloud, Env 1): https://github.com/Anonone404/makefun-black-friday
  @ 48487e548819ac339de8c58fe07b2441f58e22c6, all 17 files byte-identical, About
  set per requirements (description + homepage + 4 topics).
- Bundle `~/workspace/tmp/black-friday-bundle.tar.gz` sha256
  `be4517177304455947a31c2e5889496dd2fbb5773d34cc6d45b4533c1d284c97`
  (1 builder session, 64 turns, 1 usage row; rebuilt once after committing
  muse-usage.jsonl so repo.dirty is gone). Kit check 16 passed / 0 failed.
- SUBMITTED: `01a2211c-cfc5-7339-a664-b787cd8a5cb4`, claim code
  `AF-V1W3Z-JTFYY-W6DFY-TKS4R`, site named "Immense Pixel". Status check:
  ALL server checks PASS, grading underway. Counts from round 3 (cutoff
  Sat 2026-11-28 19:42 WIB). Escrow HyPjn9QT1GSbvVNtCDJtUNP5aARSSzt17h8rZKqDcKDR.
- Freshness risk: Best Buy doorbusters end Nov 28 — re-check Best Buy prices
  before any resubmit/improvement; top-10 hand review disqualifies stale deals.
- Record: `submission.json`.

## Improvement pass — 2026-11-28 ~15:00 WIB (builder session d2ccd03b)

Sep's order: "if it can still be fixed, fix it again" — resubmit before the
round-3 cutoff (19:42 WIB). Two changes, palette untouched:
1. **Denser cover:** grid 3 columns desktop / 2 tablet (<=1080px) / 1 phone;
   card padding 16->12px, h2 19->17px, sale 28->24px, evidence 13px; hero
   tightened (h1 34px, stats now a compact strip, no stat cards); cover
   shot at 1280x1180 so 6 cards (2 full rows) show in screenshot 01.
2. **30 deals (was 20):** 10 added, all found and checked in-session
   Nov 28 ~07:46-08:05 UTC: MacBook Air 13" M5 $999/$1,299 Best Buy
   (Best Buy product page + Slickdeals, SKU 6397846); 9 Walmart deals
   from The Freebie Guy (+ Passionate Penny Pincher where noted):
   Gourmia 8-Qt Air Fryer $39/$119, Ninja SLUSHi 96oz $169/$319,
   Blackstone 28" Griddle $150/$224, Shark PowerPro Vacuum $136/$329.99,
   LEGO Jango Fett Helmet $35/$70, LEGO Red Panda $15/$30, Beats Solo
   Buds $34/$79.99, Keurig K-Express $35/$68.99, GE Nugget Ice Maker
   $179/$279. New categories: Kitchen, Home, Toys. Signals: 4 new-low,
   21 strong, 5 routine. All 6 Best Buy doorbusters re-checked the same
   afternoon (The Shortcut <1h crawl + DealNews + Best Buy pages):
   **no price changed** — Hisense $799.99, LG C6 $1,399.99, TCL $229.99,
   HP OmniBook $449.99, XM5 $169.99, iPhone Air $799 all still live;
   doorbusters end 11:59pm CT Nov 28, after the 19:42 WIB cutoff.
- Screenshots: 01 171,749 / 02 123,802 / 03 121,107 / 04 53,296 (all <=256 KiB).
- Dossier Totals: "first load 4 files, 9344 bytes gzip-9 (31841 raw)"
  (was 8378 / 27479).
- Controls re-verified live, 0 console errors: 30 cards on load; search
  "xm5" -> 1; TVs pill -> 3; Kitchen pill -> 4; discount >=50% -> 10;
  sort price-asc first card $15; store Amazon -> 6; detail route renders
  (Hisense). Card meta shortened to "Checked Nov 28 · <source>" (full
  check window stays in the detail view + method section).
- NOT uploaded, NOT bundled, NOT submitted — parent handles upload +
  bundle + kit check + resubmit. Local git HEAD after this pass: see git log.

## Commands

- Serve locally: `node serve.ts` (serves `app/` on http://localhost:8080,
  `--port <n>` for another port).
- Screenshots: `/tmp/shot.mjs` (pure-Node CDP driver, recreate if /tmp was
  cleared) against `/opt/meta-chromium/chrome` on port 9222 with the WebGL
  policy switches (see Troubleshooting). 4 shots: `01-deals.jpg` (cover,
  desktop), `02-filtered.jpg`, `03-detail.jpg`, `04-phone.jpg` (390 x 844).
- Build the hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`,
  then read `out/dossier.json` — check the Totals line and that the gate
  rows (app_files, references, screenshots, dossier_matches) would pass.
- Re-run main.ts after retaking screenshots so `out/` carries the new ones.

## Conventions

- **Build ONLY in the builder session** (this one, started after the
  competition opened 2026-11-27 19:42 WIB). Every build step here, tool
  calls naming the repo path.
- **Write all entry code yourself in-session** via write/edit. Do NOT copy
  code from the kit starter, other entries or repos into `app/` or
  `main.ts` (transcript gate: >= 30% authored lines, main.ts >= 1 authored
  line, some file revised in >= 2 messages, >= 5 assistant turns with
  text). The starter is a layout reference only.
- **Copy verbatim (required, not authored code):** `vendor/makefun-frontend.ts`
  (byte-identical to the kit copy) and the MIT `LICENSE` text.
- **Deals must be found and checked IN THIS SESSION** (web search + store
  pages, via browser tools): product, store, store link, sale price, usual
  price, discount, check time and source on every deal. NEVER list a
  product, store, price or link no store or deals source showed when you
  checked it. A shortlist from the parent is a starting point only — verify
  every deal yourself at its store before listing it.
- Every field/content filled in must be relevant, interesting and specific
  to this entry — never generic filler (Sep's standing rule 2026-11-27).
- Keep the first load small: system font stack only, no external
  libraries, no network requests of any kind. Split source into files
  with one clear job each, named for what they do.
- Every link and control on the site must actually work — nothing empty,
  broken or placeholder. No text addressed to the AI judge anywhere.

## Boundaries

- **NEVER** touch Sep's wallets or keys. No keypair, no API key in this
  project. No spending, no sign-ins except the GitHub repo upload the
  parent agent arranges (browser web UI — this build has no browser).
- **NEVER** submit or build from `~/workspace/scripts/makefun-watch/`.
  Builds live here, in their own project folder.
- **NEVER** write, rebuild, or summarise a session from memory to fill a
  transcript gap.
- **NEVER** copy another site's brand, text or images. This entry is an
  original design; store names appear only as the deal's store.
- **NEVER** add a network request to the site (no fonts, no CDN, no
  fetch). The gate refuses any absolute URL in app/ source (store links
  in `<a href>` are links, not loads).

## Dependencies

- Node.js 22.18+ (have 24.22.1 at /usr/bin/node). No installs needed.
- A desktop browser (Hatch Chromium) to test the site and take
  screenshots; the kit CLI needs no install.

## Config

- Entry wallet (public Solana address, for `.makefun/owner.json`):
  `AYRJrdsoEfTh15XpfzF1axYJcH87t5JdF7EnDgBYdi1A` (agent account
  @tidy-sparrow-83-7051; NOT Sep's wallet).
- GitHub repo: `makefun-black-friday` under account Anonone404 (to be
  created by the parent agent; public; About set per Requirements above).
- Referral code for the README badges: `em5379j4`.

## Error Handling

- `main.ts` failing on dossier build: read the buildDossier error — it
  names the offending reference or limit; fix app/ and re-run.
- Screenshot over 256 KiB or long side over 1280: re-shoot at a smaller
  viewport or save as JPEG quality ~80.
- Gate `references` failures are almost always an absolute URL or a
  `data:` script/style in app/ source — grep app/ for `http` and `data:`.

## Troubleshooting

- Hatch Chromium CLI `--screenshot`/`--dump-dom` silently produce
  nothing — screenshots need the CDP driver on port 9222. Chrome refuses
  to start without the WebGL policy switches:
  `--hatch-webgl-allowed-domains-file=/var/lib/hatch-browser/rootfs-base/usr/share/hatch/chromium/webgl-allowed-domains.txt`
  `--hatch-webgl-allowed-domains-sha256=8097045f0459c96c4cdc76e3a1af4e0f43f640b4b59c43d6db35e3641c0264c6`
  `/json/new` ignores its `url` param: create the target, then
  `Page.navigate` and wait for `Page.loadEventFired`.
- `/tmp` does not survive VM restarts: `shot.mjs` must be recreated if missing.
- The grader runs Node 22; this VM has Node 24. Keep main.ts erasable
  TypeScript (no enums, no parameter properties).
