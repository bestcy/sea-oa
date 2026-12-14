"use client";

import React from "react";
import { assetUrl } from "./assets";
import { FOOTER_LINKS, FRIEND_LINKS } from "./data";

export function FriendLinksAndFooter() {
  const friendRows = [
    FRIEND_LINKS.slice(0, 9),
    FRIEND_LINKS.slice(9, 18),
    FRIEND_LINKS.slice(18, 27),
    FRIEND_LINKS.slice(27),
  ];

  const handleSetHomepage = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.alert("请通过浏览器设置将海员招聘网（https://www.crewcn.com）设为主页。");
  };

  const handleBookmark = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.alert("收藏中国船员招聘网请按 Ctrl+D (Win) 或 Command+D (Mac)或点击地址栏星标");
  };

  return (
    <>
      {/* Friendly Links */}
      <table width={995} cellPadding={0} cellSpacing={0} className="table2" style={{ margin: "0 auto" }}>
        <tbody>
          <tr>
            <td className="yqlj">&nbsp;&nbsp;&nbsp;友情连接</td>
            <td width={682} className="yqlj1">
              欢迎B权重≥3、外链≤50,baidu,360收入正常的高权重的正规人才招聘网站、航运等相关网站在线申请链接。QQ：414708199
            </td>
            <td width={150} className="yqlj1">
              <a
                rel="nofollow noreferrer"
                href="https://www.crewcn.com/yqljadd.asp"
                target="_blank"
                style={{ color: "#FF6600" }}
              >
                申请链接
              </a>
              ||
              <a
                rel="nofollow noreferrer"
                href="https://www.crewcn.com/yqlj.asp"
                target="_blank"
                style={{ color: "#FF6600" }}
              >
                更多链接
              </a>
              &nbsp;
            </td>
          </tr>
          <tr>
            <td valign="top" colSpan={3}>
              <table width="100%" cellSpacing={0} cellPadding={0} border={0} style={{ margin: "0 auto" }}>
                <tbody>
                  <tr>
                    <td colSpan={10} height={5} />
                  </tr>
                </tbody>
              </table>
              <table width="98%" cellSpacing={0} cellPadding={0} border={0} style={{ margin: "0 auto" }}>
                <tbody>
                  {friendRows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((link, cIdx) => (
                        <td key={`${rIdx}-${cIdx}-${link.label}`} className="ljs">
                          <a href={link.href} target="_blank" rel="noreferrer" title={link.title}>
                            {link.label}
                          </a>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Set Homepage & Bookmark Strip */}
      <table width={995} cellPadding={0} cellSpacing={0} border={0} style={{ margin: "0 auto" }}>
        <tbody>
          <tr>
            <td align="center" width="50%" height={30}>
              <img
                src={assetUrl("/sites/crewcn/images/zhuye.gif")}
                width={17}
                height={19}
                className="align-absmiddle"
                alt="设为首页"
              />
              &nbsp;
              <a
                href="https://www.crewcn.com/"
                onClick={handleSetHomepage}
                style={{ fontSize: "16px", fontWeight: "bold" }}
              >
                将海员招聘网设定为首页
              </a>
            </td>
            <td align="center" width="50%">
              <img
                src={assetUrl("/sites/crewcn/images/shouc.gif")}
                width={18}
                height={17}
                className="align-absmiddle"
                alt="放入收藏夹"
              />
              &nbsp;
              <a
                href="https://www.crewcn.com/"
                onClick={handleBookmark}
                style={{ fontSize: "16px", fontWeight: "bold" }}
              >
                将海员招聘网放入收藏夹
              </a>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Footer */}
      <table width={995} border={0} cellPadding={0} cellSpacing={0} style={{ margin: "0 auto" }}>
        <tbody>
          <tr>
            <td align="center" width="88%" height={25} style={{ backgroundColor: "#CCDFFF" }}>
              {FOOTER_LINKS.map((link, idx) => (
                <React.Fragment key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    style={link.highlight ? { color: "#FF0000" } : undefined}
                  >
                    {link.label}
                  </a>
                  {idx < FOOTER_LINKS.length - 1 && " | "}
                </React.Fragment>
              ))}
            </td>
            <td align="center" width="12%" style={{ backgroundColor: "#CCDFFF" }} />
          </tr>
          <tr>
            <td width="88%" height={130} valign="top" className="endig">
              <p className="unend">
                <strong style={{ color: "#FF0033" }}>
                  注意:本站只是提供船员招聘与船员求职的平台,我们网站不招聘船员,船员求职请查看招聘信息里的企业联系方式，
                  <span style={{ color: "#D5D500" }}>不要用以下联系方式</span>!
                </strong>
                <br />
                （中国船员招聘网拒绝任何电话营销）网站联系电话:0576-84331008&nbsp;84331002&nbsp;
                <img
                  src={assetUrl("/sites/crewcn/images/mls.gif")}
                  width={238}
                  height={16}
                  className="align-absmiddle"
                  alt="传真与联系邮箱"
                />
                <br />
                在线企业客服：
                <a
                  rel="nofollow noreferrer"
                  href="tencent://message/?uin=304537715&Site=中国船员招聘网&Menu=yes"
                  target="_blank"
                  title="点击这里与海员招聘网客服联系"
                >
                  <img
                    src={assetUrl("/sites/crewcn/images/qq.gif")}
                    width={61}
                    height={16}
                    alt="点击这里给我发消息"
                  />
                </a>
                &nbsp;304537715&nbsp;
                <a
                  rel="nofollow noreferrer"
                  href="tencent://message/?uin=414708199&Site=中国船员招聘网&Menu=yes"
                  target="_blank"
                >
                  <img
                    src={assetUrl("/sites/crewcn/images/qq.gif")}
                    width={61}
                    height={16}
                    alt="点击这里给我发消息"
                  />
                </a>
                &nbsp;414708199&nbsp;(在线QQ只受理海员招聘企业业务)
                <br />
                *&nbsp;&nbsp;版权所有&nbsp;
                <a href="https://www.crewcn.com/" target="_blank" rel="noreferrer" title="海员招聘网">
                  中国船员招聘网
                </a>{" "}
                Copyright&nbsp;&copy;&nbsp;2009-2026 crewcn.com All Rights Reserved.&nbsp;&nbsp;*
                <br />
                <a rel="nofollow noreferrer" href="https://www.crewcn.com/xkz.html" target="_blank">
                  电信经营许可证:浙B2-20140109
                </a>
                ＆
                <a rel="nofollow noreferrer" href="https://www.crewcn.com/xkz.html" target="_blank">
                  人力资源许可证:(浙)人服证字(2024)第1003000113
                </a>
                <br />
                <a
                  rel="nofollow noreferrer"
                  href="http://beian.miit.gov.cn"
                  target="_blank"
                  title="查看备案"
                >
                  浙ICP备08004460号
                </a>
                ＆
                <img
                  src={assetUrl("/sites/crewcn/images/ga.png")}
                  width={20}
                  height={20}
                  alt="公安备案"
                  style={{ textAlign: "center", verticalAlign: "middle" }}
                />
                <a
                  rel="nofollow noreferrer"
                  href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=33100302000001"
                  target="_blank"
                  title="公安备案"
                >
                  浙公网安备33100302000001号
                </a>
              </p>
            </td>
            <td width="12%" height={130} className="endig">
              <img src={assetUrl("/sites/crewcn/images/tz_wlbj.gif")} width={50} height={52} alt="网警备案" />
              &nbsp;
              <img
                src={assetUrl("/sites/crewcn/images/ind.gif")}
                width={35}
                height={42}
                alt="浙公网安备33100302000001号"
              />
              <br />
              执行:62.500ms
              <br />
            </td>
          </tr>
          <tr>
            <td align="center" valign="top" colSpan={2} height={5} />
          </tr>
        </tbody>
      </table>
    </>
  );
}
