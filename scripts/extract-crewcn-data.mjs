import fs from "node:fs";

const html = fs.readFileSync(
  "D:/cy_code/sea-oa/docs/research/crewcn/raw/index.html",
  "utf8"
);

function toSourceUrl(href) {
  if (!href) return "https://www.crewcn.com/";
  const h = href.trim();
  if (h === "#" || h.startsWith("javascript:") || h.startsWith("tencent://")) return h;
  if (/^https?:\/\//i.test(h)) return h;
  if (h.startsWith("/")) return "https://www.crewcn.com" + h;
  return "https://www.crewcn.com/" + h;
}

function toLocalImg(src) {
  const full = src.startsWith("http")
    ? src
    : "https://www.crewcn.com" + (src.startsWith("/") ? src : "/" + src);
  const u = new URL(full);
  if (u.pathname.includes("validatecode.asp")) return "/sites/crewcn/images/validatecode.png";
  return "/sites/crewcn/" + u.pathname.replace(/^\/+/, "");
}

// 1. Latest companies
const compSection = html.slice(html.indexOf("最新船员招聘企业"), html.indexOf("船员招聘公告"));
const companies = [
  ...compSection.matchAll(
    /<td class="inco">&middot;<a href="([^"]+)" title="([^"]+)"[^>]*>([^<]+)<\/a><font color="([^"]+)">([^<]+)<\/font><\/td>/g
  ),
].map((m) => ({
  href: toSourceUrl(m[1]),
  title: m[2],
  display: m[3],
  badgeColor: m[4],
  badge: m[5],
}));

// 2. Announcements
const ggSection = html.slice(html.indexOf('id="marquees"'), html.indexOf("<!-- new qiye end -->"));
const announcements = [
  ...ggSection.matchAll(
    /<td class="inggao">&middot;<a href="([^"]+)" title="([^"]+)"[^>]*>([^<]+)<\/a><\/td>/g
  ),
].map((m) => ({
  href: toSourceUrl(m[1]),
  title: m[2],
  display: m[3],
}));

// 3. Left ads
const leftAdSection = html.slice(
  html.indexOf("<!-- 企业公告 登陆结束 -->"),
  html.indexOf("<!-- sousou start -->")
);
const leftAds = [
  ...leftAdSection.matchAll(
    /<a href="([^"]+)"[^>]*><img src="([^"]+)" width="(\d+)" height="(\d+)"[^>]*alt="([^"]*)"/g
  ),
].map((m) => ({
  href: toSourceUrl(m[1]),
  src: toLocalImg(m[2]),
  width: Number(m[3]),
  height: Number(m[4]),
  alt: m[5],
}));

// 4. Select options
function getSelectOptions(name) {
  const re = new RegExp(`<select[^>]*name="${name}"[^>]*>([\\s\\S]*?)</select>`, "i");
  const m = html.match(re);
  if (!m) return [];
  return [...m[1].matchAll(/<option value="([^"]*)"[^>]*>([^<]+)<\/option>/g)].map((o) => ({
    value: o[1],
    label: o[2].trim(),
  }));
}
const searchOptions = {
  positions: getSelectOptions("szhiwei"),
  certificates: getSelectOptions("area"),
  shipTypes: getSelectOptions("zhiwu"),
  provinces: getSelectOptions("province"),
  publishTimes: getSelectOptions("shijian"),
};

// 5. Recommended jobs
const recJobSec = html.slice(
  html.indexOf("<!-- top hai yuan xinxi start -->"),
  html.indexOf("<!-- top hai yuan xinxi end -->")
);
const recommendedJobs = [
  ...recJobSec.matchAll(
    /<td height="27">&middot;<a href="([^"]+)"[^>]*>([^<]+)<\/a>&nbsp;<font color="([^"]+)">([^<]+)<\/font><\/td>/g
  ),
].map((m) => ({
  href: toSourceUrl(m[1]),
  text: m[2],
  badgeColor: m[3],
  badge: m[4],
}));

// 6. Recommended seafarers
const recSeaSec = html.slice(
  html.indexOf("<!-- top hai yuan start -->"),
  html.indexOf("<!-- top hai yuan end -->")
);
const recommendedSeafarers = [
  ...recSeaSec.matchAll(
    /<td height="28">&middot;<a href="([^"]+)"[^>]*>([^<]+)<\/a>&nbsp;<font color="([^"]+)">([^<]+)<\/font><\/td>/g
  ),
].map((m) => ({
  href: toSourceUrl(m[1]),
  text: m[2].replace(/&nbsp;/g, "\u00A0"),
  badgeColor: m[3],
  badge: m[4],
}));

// 7. Downloads
const dlSec = html.slice(
  html.indexOf("<!-- cyzlxzstart -->"),
  html.indexOf("<!-- cyzlxz end -->")
);
const downloads = [
  ...dlSec.matchAll(
    /<td height="27">&middot;<a href="([^"]+)" title="([^"]+)"[^>]*>([^<]+)<\/a><\/td>/g
  ),
].map((m) => ({
  href: toSourceUrl(m[1]),
  title: m[2],
  display: m[3],
}));

// 8. FAQs
const faqSec = html.slice(
  html.indexOf("<!-- wenti start -->"),
  html.indexOf("<!-- wenti end -->")
);
const faqs = [
  ...faqSec.matchAll(
    /<td height="27">&middot;<a href="([^"]+)" title="([^"]+)"[^>]*>([^<]+)<\/a><\/td>/g
  ),
].map((m) => ({
  href: toSourceUrl(m[1]),
  title: m[2],
  display: m[3],
}));

// 9. Top pair ads (377x60) & Sponsor grid ads (180x50)
const qyAdSec = html.slice(
  html.indexOf("<!-- qy AD start -->"),
  html.indexOf("<!-- qy AD end -->")
);
const topPairAds = [
  ...qyAdSec.matchAll(
    /<td class="(ad8[lr])"><a[^>]*href="([^"]+)"[^>]*><img src="([^"]+)" width="(\d+)" height="(\d+)"[^>]*alt="([^"]*)"/g
  ),
].map((m) => ({
  align: m[1] === "ad8l" ? "left" : "right",
  href: toSourceUrl(m[2]),
  src: toLocalImg(m[3]),
  width: Number(m[4]),
  height: Number(m[5]),
  alt: m[6],
}));
const sponsorGridAds = [
  ...qyAdSec.matchAll(
    /<td class="ad1"><a[^>]*href="([^"]+)"[^>]*><img src="([^"]+)" width="(\d+)" height="(\d+)"[^>]*alt="([^"]*)"/g
  ),
].map((m) => ({
  href: toSourceUrl(m[1]),
  src: toLocalImg(m[2]),
  width: Number(m[3]),
  height: Number(m[4]),
  alt: m[5],
}));

// 10. Latest jobs (18 rows)
const jobsSec = html.slice(
  html.indexOf("<!-- hai yuan zhao pin start -->"),
  html.indexOf("<!-- hai yuan zhao pin end -->")
);
const latestJobs = [
  ...jobsSec.matchAll(
    /<td height="29" align="center"><img[^>]*><\/td>\s*<td align="center"><a href="([^"]+)"[^>]*>([^<]+)<\/a><\/td>\s*<td align="left">([^<]+)<\/td>\s*<td align="left">([^<]+)<\/td>\s*<td align="center">([^<]+)<\/td>\s*<td align="center">([^<]+)<\/td>\s*<td align="left"><a href="([^"]+)"[^>]*>([^<]+)<\/a><\/td>\s*<td align="left">([^<]+)<\/td>/g
  ),
].map((m) => ({
  jobHref: toSourceUrl(m[1]),
  position: m[2].trim(),
  cert: m[3].trim(),
  shipType: m[4].trim(),
  tonnage: m[5].trim(),
  route: m[6].trim(),
  companyHref: toSourceUrl(m[7]),
  company: m[8].trim(),
  postedAt: m[9].trim(),
}));

// 11. Latest resumes (18 rows)
const resSec = html.slice(
  html.indexOf("<!-- hai yuan start -->"),
  html.indexOf("<!-- hai yuan end -->")
);
const latestResumes = [
  ...resSec.matchAll(
    /<td align="center" height="28"><img[^>]*><\/td>\s*<td align="left"><a href="([^"]+)"[^>]*>([^<]+)<\/a><\/td>\s*<td align="left">([^<]+)<\/td>\s*<td align="left">([^<]+)<\/td>\s*<td align="left">([^<]+)<\/td>\s*<td align="left">([^<]+)<\/td>\s*<td align="left">([^<]+)<\/td>\s*<td align="left">([^<]+)<\/td>\s*<td align="left">([^<]+)<\/td>\s*<td align="center">([^<]+)<\/td>/g
  ),
].map((m) => ({
  href: toSourceUrl(m[1]),
  name: m[2].trim(),
  age: m[3].trim(),
  position: m[4].trim(),
  cert: m[5].trim(),
  experience: m[6].trim(),
  shipType: m[7].trim(),
  salary: m[8].trim(),
  hometown: m[9].trim(),
  updatedAt: m[10].trim(),
}));

// 12. 4 News panels
const newsSec = html.slice(
  html.indexOf("<!-- hai yuan news start -->"),
  html.indexOf("<!-- hai yuan news end -->")
);
const panelTitles = [...newsSec.matchAll(/<div class="nt2">([^<]+)<\/div>/g)].map((m) => m[1]);
const panelBlocks = newsSec
  .split('<table align="center" width="375" cellpadding="0" cellspacing="0" class="table3">')
  .slice(1);
const newsPanels = panelBlocks.map((blk, i) => {
  const end = blk.indexOf("</table>");
  const inner = blk.slice(0, end);
  const items = [
    ...inner.matchAll(/<td class="nttd">&middot;<a href="([^"]+)"[^>]*>([^<]+)<\/a><\/td>/g),
  ].map((m) => ({
    href: toSourceUrl(m[1]),
    title: m[2].trim(),
  }));
  const moreMatch = inner.match(/<a href="([^"]+)"[^>]*title="([^"]+)"[^>]*><img/);
  return {
    heading: panelTitles[i],
    moreHref: moreMatch ? toSourceUrl(moreMatch[1]) : "https://www.crewcn.com/news/",
    moreTitle: moreMatch ? moreMatch[2] : "更多",
    items,
  };
});

// 13. Friend links
const flSec = html.slice(html.indexOf("友情连接"), html.indexOf("将海员招聘网设定为首页"));
const friendLinks = [
  ...flSec.matchAll(/<td class="ljs"><a[^>]*href="([^"]+)"[^>]*title="([^"]*)"[^>]*>([^<]+)<\/a><\/td>/g),
].map((m) => ({
  href: toSourceUrl(m[1]),
  title: m[2],
  label: m[3],
}));

const out = {
  companies,
  announcements,
  leftAds,
  searchOptions,
  recommendedJobs,
  recommendedSeafarers,
  downloads,
  faqs,
  topPairAds,
  sponsorGridAds,
  latestJobs,
  latestResumes,
  newsPanels,
  friendLinks,
};

fs.writeFileSync(
  "D:/cy_code/sea-oa/docs/research/crewcn/extracted-data.json",
  JSON.stringify(out, null, 2),
  "utf8"
);

// Also write strongly typed TypeScript module directly into src/components/sites/crewcn/data.ts
const tsContent = `// Extracted real content from https://www.crewcn.com/ (2026-12-14)
export interface NavItem {
  label: string;
  href: string;
  title?: string;
}

export interface CompanyItem {
  href: string;
  title: string;
  display: string;
  badgeColor: string;
  badge: string;
}

export interface AnnouncementItem {
  href: string;
  title: string;
  display: string;
}

export interface AdBanner {
  href: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  align?: "left" | "right";
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SearchOptions {
  positions: SelectOption[];
  certificates: SelectOption[];
  shipTypes: SelectOption[];
  provinces: SelectOption[];
  publishTimes: SelectOption[];
}

export interface RecommendedItem {
  href: string;
  text: string;
  badgeColor: string;
  badge: string;
}

export interface SidebarLinkItem {
  href: string;
  title: string;
  display: string;
}

export interface JobRow {
  jobHref: string;
  position: string;
  cert: string;
  shipType: string;
  tonnage: string;
  route: string;
  companyHref: string;
  company: string;
  postedAt: string;
}

export interface ResumeRow {
  href: string;
  name: string;
  age: string;
  position: string;
  cert: string;
  experience: string;
  shipType: string;
  salary: string;
  hometown: string;
  updatedAt: string;
}

export interface NewsPanel {
  heading: string;
  moreHref: string;
  moreTitle: string;
  items: { href: string; title: string }[];
}

export interface FriendLink {
  href: string;
  title: string;
  label: string;
}

export const SOURCE_ORIGIN = "https://www.crewcn.com";

export const QUICK_TABS: NavItem[] = [
  { label: "最新船员招聘", href: "https://www.crewcn.com/qyzp/" },
  { label: "最新船员求职", href: "https://www.crewcn.com/hyrencai/" },
  { label: "招聘企业注册", href: "https://www.crewcn.com/comp/reg.asp" },
  { label: "船员求职注册", href: "https://www.crewcn.com/pers/reg.asp" },
];

export const NAV_ITEMS: NavItem[] = [
  { label: "本站首页", href: "/" },
  { label: "船员招聘", href: "https://www.crewcn.com/qyzp/", title: "船员招聘信息" },
  { label: "船员求职", href: "https://www.crewcn.com/hyrencai/", title: "船员求职信息" },
  { label: "推荐招聘", href: "https://www.crewcn.com/qyzp/vipzhaopin.asp", title: "推荐企业船员招聘信息" },
  { label: "高级船员", href: "https://www.crewcn.com/hyrencai/viphyrencai.asp", title: "高级船员求职信息" },
  { label: "企业公告", href: "https://www.crewcn.com/gonggao/", title: "所有企业公告" },
  { label: "所有企业", href: "https://www.crewcn.com/qiye.asp", title: "招聘企业库" },
  { label: "船员资讯", href: "https://www.crewcn.com/news/", title: "最新船员资讯" },
  { label: "资料下载", href: "https://www.crewcn.com/download/", title: "船员资料下载" },
];

export const FOOTER_LINKS: (NavItem & { highlight?: boolean })[] = [
  { label: "站内地图", href: "https://www.crewcn.com/maps.asp" },
  { label: "本站公告", href: "https://www.crewcn.com/rcnew.asp?typeid=1" },
  { label: "常见问题", href: "https://www.crewcn.com/rcnew.asp?typeid=2" },
  { label: "服务条款", href: "https://www.crewcn.com/Terms.asp" },
  { label: "隐私条款", href: "https://www.crewcn.com/privacy.asp" },
  { label: "会员服务", href: "https://www.crewcn.com/rmb.asp", highlight: true },
  { label: "广告服务", href: "https://www.crewcn.com/guanggao.asp" },
  { label: "关于我们", href: "https://www.crewcn.com/about.asp" },
  { label: "联系本站", href: "https://www.crewcn.com/contact.asp" },
  { label: "留言举报", href: "https://www.crewcn.com/news/guestbook.asp" },
];

export const LATEST_COMPANIES: CompanyItem[] = ${JSON.stringify(companies, null, 2)};

export const ANNOUNCEMENTS: AnnouncementItem[] = ${JSON.stringify(announcements, null, 2)};

export const LEFT_ADS: AdBanner[] = ${JSON.stringify(leftAds, null, 2)};

export const SEARCH_OPTIONS: SearchOptions = ${JSON.stringify(searchOptions, null, 2)};

export const RECOMMENDED_JOBS: RecommendedItem[] = ${JSON.stringify(recommendedJobs, null, 2)};

export const RECOMMENDED_SEAFARERS: RecommendedItem[] = ${JSON.stringify(recommendedSeafarers, null, 2)};

export const DOWNLOAD_ITEMS: SidebarLinkItem[] = ${JSON.stringify(downloads, null, 2)};

export const FAQ_ITEMS: SidebarLinkItem[] = ${JSON.stringify(faqs, null, 2)};

export const TOP_PAIR_ADS: AdBanner[] = ${JSON.stringify(topPairAds, null, 2)};

export const SPONSOR_GRID_ADS: AdBanner[] = ${JSON.stringify(sponsorGridAds, null, 2)};

export const LATEST_JOBS: JobRow[] = ${JSON.stringify(latestJobs, null, 2)};

export const LATEST_RESUMES: ResumeRow[] = ${JSON.stringify(latestResumes, null, 2)};

export const NEWS_PANELS: NewsPanel[] = ${JSON.stringify(newsPanels, null, 2)};

export const FRIEND_LINKS: FriendLink[] = ${JSON.stringify(friendLinks, null, 2)};
`;

fs.mkdirSync("D:/cy_code/sea-oa/src/components/sites/crewcn", { recursive: true });
fs.writeFileSync("D:/cy_code/sea-oa/src/components/sites/crewcn/data.ts", tsContent, "utf8");

console.log({
  companies: companies.length,
  announcements: announcements.length,
  leftAds: leftAds.length,
  positions: searchOptions.positions.length,
  certs: searchOptions.certificates.length,
  shipTypes: searchOptions.shipTypes.length,
  provinces: searchOptions.provinces.length,
  publishTimes: searchOptions.publishTimes.length,
  recommendedJobs: recommendedJobs.length,
  recommendedSeafarers: recommendedSeafarers.length,
  downloads: downloads.length,
  faqs: faqs.length,
  topPairAds: topPairAds.length,
  sponsorGridAds: sponsorGridAds.length,
  latestJobs: latestJobs.length,
  latestResumes: latestResumes.length,
  newsPanels: newsPanels.map((p) => `${p.heading}:${p.items.length}`),
  friendLinks: friendLinks.length,
});
