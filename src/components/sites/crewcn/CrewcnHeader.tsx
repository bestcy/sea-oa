"use client";

import React, { useEffect, useState } from "react";
import { assetUrl } from "./assets";
import { NAV_ITEMS, QUICK_TABS } from "./data";

const WEEKDAYS = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];

function formatChineseDateTime(date: Date): string {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const w = WEEKDAYS[date.getDay()];
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");
  return `${y}年${m}月${d}日\u3000${w}\u3000${hh}:${mm}:${ss}`;
}

export function CrewcnHeader() {
  const [dateTimeText, setDateTimeText] = useState<string>("2026年12月14日\u3000星期一\u300017:42:24");

  useEffect(() => {
    const updateNow = () => setDateTimeText(formatChineseDateTime(new Date()));
    const initTimer = window.setTimeout(updateNow, 0);
    const clockInterval = window.setInterval(updateNow, 1000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(clockInterval);
    };
  }, []);

  const handleSetHomepage = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.alert("请通过浏览器设置将本站（https://www.crewcn.com）设为主页。");
  };

  const handleBookmark = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.alert("收藏中国船员招聘网请按 Ctrl+D (Win) 或 Command+D (Mac)或点击地址栏星标");
  };

  return (
    <>
      <table
        width={995}
        cellPadding={0}
        cellSpacing={0}
        border={0}
        className="topbo"
        style={{ margin: "0 auto", height: "110px" }}
      >
        <tbody>
          <tr>
            <td height={15} align="right">
              <a href="#set-homepage" onClick={handleSetHomepage} style={{ color: "#990000" }}>
                设定为首页
              </a>{" "}
              <span style={{ color: "#990000" }}>|</span>{" "}
              <a href="#bookmark" onClick={handleBookmark} style={{ color: "#990000" }}>
                放入收藏夹
              </a>
              &nbsp;&nbsp;
            </td>
          </tr>
          <tr>
            <td>
              <table width="100%" border={0} cellSpacing={0} cellPadding={0} style={{ margin: "0 auto" }}>
                <tbody>
                  <tr>
                    <td width="25%" align="center" valign="top">
                      <img
                        src={assetUrl("/sites/crewcn/image/logo.gif")}
                        alt="中国船员招聘网是提供船员招聘求职的海员招聘网站"
                        width={230}
                        height={65}
                      />
                      <br />
                      <span className="lgz">精耕数载值得信赖 船员招聘网求职首选网站</span>
                    </td>
                    <td width="75%" align="center">
                      <table width="100%" border={0} cellSpacing={0} cellPadding={0} style={{ margin: "0 auto" }}>
                        <tbody>
                          <tr>
                            <td width="60%" height={40} align="center" valign="top">
                              <span style={{ color: "#0080FF" }}>{dateTimeText}</span>
                            </td>
                            <td width="40%" align="center" valign="top">
                              <a
                                href="https://www.crewcn.com/rmb.asp"
                                title="海员招聘网会员服务"
                                target="_blank"
                                rel="noreferrer"
                                style={{ color: "#FF0066", fontWeight: "bold" }}
                              >
                                海员招聘服务
                              </a>
                              <img
                                src={assetUrl("/sites/crewcn/images/188.gif")}
                                width={50}
                                height={13}
                                alt="查看服务价格"
                              />
                              {"\u3000"}
                              <a
                                rel="nofollow noreferrer"
                                href="https://www.crewcn.com/comp/login.asp"
                                target="_blank"
                                style={{ color: "#008000", fontSize: "13px", fontWeight: "bold" }}
                              >
                                企业登录
                              </a>
                              {"\u3000"}
                              <a
                                rel="nofollow noreferrer"
                                href="https://www.crewcn.com/pers/login.asp"
                                target="_blank"
                                style={{ color: "#008000", fontSize: "13px", fontWeight: "bold" }}
                              >
                                船员登录
                              </a>
                              {"\u3000"}
                            </td>
                          </tr>
                          <tr>
                            <td width="100%" height={50} valign="top" colSpan={2}>
                              <table width="95%" cellSpacing={0} cellPadding={0} border={0} style={{ margin: "0 auto" }}>
                                <tbody>
                                  <tr>
                                    {QUICK_TABS.map((tab, idx) => (
                                      <td key={tab.label} align="center">
                                        <div className="m1">
                                          <a
                                            href={tab.href}
                                            target="_blank"
                                            rel={idx >= 2 ? "nofollow noreferrer" : "noreferrer"}
                                          >
                                            {idx < 2 ? <strong>{tab.label}</strong> : tab.label}
                                          </a>
                                        </div>
                                      </td>
                                    ))}
                                  </tr>
                                </tbody>
                              </table>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Primary Navigation Bar */}
      <table width={995} border={0} cellSpacing={0} cellPadding={0} style={{ margin: "0 auto", height: "37px" }}>
        <tbody>
          <tr>
            {NAV_ITEMS.map((item, idx) => (
              <React.Fragment key={item.label}>
                <td className="dh">
                  <a
                    href={item.href === "/" ? assetUrl("/") : item.href}
                    title={item.title}
                    target={item.href === "/" ? undefined : "_blank"}
                    rel={item.href === "/" ? undefined : "noreferrer"}
                  >
                    <strong>{item.label}</strong>
                  </a>
                </td>
                {idx < NAV_ITEMS.length - 1 && <td className="dhk">&nbsp;</td>}
              </React.Fragment>
            ))}
          </tr>
          <tr>
            <td colSpan={17} height={3} />
          </tr>
        </tbody>
      </table>
    </>
  );
}
