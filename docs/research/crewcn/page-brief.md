# CrewCN (`https://www.crewcn.com/`) Page Brief & Route Map

## 1. Route & Ownership Map

| Source URL | Local Route | Primary Files |
|---|---|---|
| `https://www.crewcn.com/` | `/` | `src/app/page.tsx`, `src/app/layout.tsx`, `src/components/sites/crewcn/*` |
| Out-of-scope subpages (`/qyzp/*`, `/hyrencai/*`, `/company.asp`, `/news/*`, `/download/*`, `/gonggao/*`, `/comp/*`, `/pers/*`, etc.) | External link preserved (`https://www.crewcn.com/...`) | Disclosed outbound links in `src/components/sites/crewcn/data.ts` |

## 2. Layout & Typography Measurements

- **Canvas background**: `#EAF1F9` + `url(/sites/crewcn/index.files/body_bg1.png) repeat-x` (tiled blue watermark).
- **Main wrapper**: Fixed `1000px` centered `#FFFFFF` table (`995px` inner header/footer tables). Capped at `1000px` on wide viewports (1920px+); fixed non-responsive `1000px` layout on mobile (390px), matching source.
- **Typography**:
  - Global base: `"新宋体", "NSimSun", "SimSun", serif`, `12px`, `#555555`
  - Nav bar (`.dh`): `14px`, bold, `letter-spacing: 2px`, `#FFFFFF`, hover `#BEBEBE` underlined
  - Panel titles (`.m`, `.newcomp`, `.gggd`, `.yqlj`): `13px`, bold, `#00538A`
  - Form inputs (`.input`, `.formsh`): `Arial`, bold, `#005FEC`
  - Bottom CTA bar (`.bottom-bar-con`): `'Microsoft YaHei'`, `32px` headline / `18px` CTA button, `16px/50px SimSun` login link
- **Palette**: `#EAF1F9` (canvas), `#FFFFFF` (wrapper), `#00538A` / `#0072E3` / `#005FEC` (primary blues), `#AAD5FF` / `#CEE7FF` / `#BFDFFF` (borders), `#FFFFCC` (table headers), `#CCDFFF` (footer utility strip), `#E3F0FF` (promo slogan bar), `#FF0000` / `#FF0066` / `#008000` / `#00CC00` (badges/accents).

## 3. Section Order (Top to Bottom)

1. **Header (`.topbo`, `995x110`)**: Utility links (`设定为首页 | 放入收藏夹`), logo (`230x65`) + tagline, live Chinese clock, service/login links, 4 `.m1` quick tabs (`120x28`).
2. **Primary Nav Bar (`.dh`, `995x37`)**: 9 links with `.dhk` (`9x34`) separators.
3. **Top Promo Banner (`#topad`, `995x185`)**: `gg_index_top01-1.jpg` (`995x157`) + slogan bar; auto-collapses smoothly after 20s (matching `topad.js`).
4. **Top 3-Column Row (`995px`)**:
   - Left (`230px`): Member Window (`会员窗口`) login form with interactive 4-digit captcha refresh, company/seafarer radio toggle, validation, and QQ login buttons.
   - Center (`553px`): Latest Recruiting Companies (`最新船员招聘企业`), 3×10 grid (30 companies) with `认`/`荐` badges.
   - Right (`200px`): Recruiting Announcements (`船员招聘公告`), 11 items scrolling smoothly upward with pause-on-hover.
5. **Two-Column Main Body (`230px` + `5px` + `760px`)**:
   - **Left Sidebar (`230px`)**: 10 stacked `230x60` ads, Search Box (`.searimg`, 5 `<select>` controls + keyword + `职位搜索`/`船员搜索` radios + local filter trigger), Recommended Jobs (15), Recommended Seafarers (15), Downloads (10), FAQs (10).
   - **Right Main Column (`760px`)**: 2×2 featured `377x60` ads, 4×9 sponsor logo grid (`36 × 180x50` ads), Latest Recruiting Jobs table (18 rows + `star.gif`), `760x81` banner (`ad12-1.gif`), Latest Seafarer Resumes table (18 rows + `arrow_01.gif`), `760x78` banner (`ad-1.gif`), 2×2 News/Info 4-panel grid (`船员资讯`, `船员考试`, `院校动态`, `政策法规`, 8 items each).
6. **Friendly Links (`995px`)**: 29 links + apply/more links.
7. **Homepage / Bookmark Strip (`995x30`)**.
8. **Footer (`995px`)**: `#CCDFFF` utility link bar + `.endig` (`130px`) legal notice, phone/QQ/fax, copyright, telecom/HR licenses, ICP & police filings, security badges.
9. **Fixed Overlays**: `#logintip` dark translucent bottom registration CTA bar (dismissible) + `#returnTop` fixed scroll-to-top button.

## 4. Asset Inventory

All 91 source assets (52 animated GIF banners, 37 UI/background sprites & icons, 1 top promo JPG, 1 favicon) were downloaded locally into `public/sites/crewcn/` with 0 failures. Full URL-to-local mapping is recorded in `docs/research/crewcn/asset-map.json`.
