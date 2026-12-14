import type { Metadata } from "next";
import { assetUrl, CREWCN_CSS_VARS_STYLE } from "@/components/sites/crewcn/assets";
import "./globals.css";

export const metadata: Metadata = {
  title: "船员招聘网-中国航运业在线海员招聘网船员求职专业网站",
  description:
    "船员招聘网是中国专业的海员招聘网站，立足于船员招聘及船员求职，打造前卫的海员在线船讯网站！提供海员招聘及海员求职服务的在线海员招聘网,在线航运企业船员招聘职位以及在线海员求职信息实时发布,作为一个海员之家我们将一如既往地提供船讯,打消严峻的船员求职局面,为就业难贡献一份力。",
  keywords: [
    "船员招聘网",
    "中国船员招聘网",
    "海员招聘网",
    "船员招聘",
    "中国海员招聘网",
    "海员招聘",
    "中国船员",
    "中国海员",
    "海员在线",
    "船讯",
    "船员求职",
    "海员求职",
  ],
  icons: {
    icon: assetUrl("/sites/crewcn/favicon.ico"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <style dangerouslySetInnerHTML={{ __html: CREWCN_CSS_VARS_STYLE }} />
      </head>
      <body className="crewcn-body">{children}</body>
    </html>
  );
}
