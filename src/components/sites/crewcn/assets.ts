export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export const CREWCN_CSS_VARS_STYLE = `:root {
  --crewcn-bg-body: url("${assetUrl("/sites/crewcn/index.files/body_bg1.png")}");
  --crewcn-bg-m1: url("${assetUrl("/sites/crewcn/image/bg2005_11.gif")}");
  --crewcn-bg-daoh: url("${assetUrl("/sites/crewcn/images/daoh.gif")}");
  --crewcn-bg-daoh1: url("${assetUrl("/sites/crewcn/images/daoh1.gif")}");
  --crewcn-bg-topbo: url("${assetUrl("/sites/crewcn/images/topbod.gif")}");
  --crewcn-bg-searimg: url("${assetUrl("/sites/crewcn/index.files/searchbar228.gif")}");
  --crewcn-bg-rightbg: url("${assetUrl("/sites/crewcn/images/rightbg.gif")}");
  --crewcn-bg-rightleft: url("${assetUrl("/sites/crewcn/images/rightleft.gif")}");
  --crewcn-bg-rightright: url("${assetUrl("/sites/crewcn/images/rightright.gif")}");
  --crewcn-bg-rightbg3: url("${assetUrl("/sites/crewcn/images/rightbg3.gif")}");
  --crewcn-bg-tbs: url("${assetUrl("/sites/crewcn/index.files/defaultbar1.gif")}");
  --crewcn-bg-dians: url("${assetUrl("/sites/crewcn/images/Dian.gif")}");
  --crewcn-bg-yqlj: url("${assetUrl("/sites/crewcn/images/yqlj.gif")}");
  --crewcn-bg-yqlj1: url("${assetUrl("/sites/crewcn/images/yqlj1.gif")}");
  --crewcn-bg-bottom: url("${assetUrl("/sites/crewcn/image/bottom.gif")}");
}`;
