"use client";

import React from "react";
import { assetUrl } from "./assets";
import {
  LATEST_JOBS,
  LATEST_RESUMES,
  NEWS_PANELS,
  type JobRow,
  type ResumeRow,
} from "./data";
import type { SearchQuery } from "./LeftSidebar";

interface RightMainColumnProps {
  activeSearch: SearchQuery | null;
  onClearSearch: () => void;
}

function buildSourceSearchUrl(q: SearchQuery): string {
  const params = new URLSearchParams();
  if (q.position) params.set("szhiwei", q.position);
  if (q.certificate) params.set("area", q.certificate);
  if (q.shipType) params.set("zhiwu", q.shipType);
  if (q.province) params.set("province", q.province);
  if (q.publishTime) params.set("shijian", q.publishTime);
  if (q.keyword) params.set("key", q.keyword);
  params.set("keytype", q.keytype);
  return `https://www.crewcn.com/searchjobs.asp?${params.toString()}`;
}

function filterJobs(rows: JobRow[], q: SearchQuery | null): JobRow[] {
  if (!q || q.keytype !== "comp") return rows;
  return rows.filter((row) => {
    if (q.position && !row.position.includes(q.position)) return false;
    if (q.certificate && row.cert !== q.certificate) return false;
    if (q.shipType && q.shipType !== "均可" && !row.shipType.includes(q.shipType)) return false;
    if (q.province && !row.route.includes(q.province) && !row.company.includes(q.province)) return false;
    if (q.keyword) {
      const hay = `${row.position} ${row.cert} ${row.shipType} ${row.tonnage} ${row.route} ${row.company}`;
      if (!hay.toLowerCase().includes(q.keyword.toLowerCase())) return false;
    }
    return true;
  });
}

function filterResumes(rows: ResumeRow[], q: SearchQuery | null): ResumeRow[] {
  if (!q || q.keytype !== "pers") return rows;
  return rows.filter((row) => {
    if (q.position && !row.position.includes(q.position)) return false;
    if (q.certificate && row.cert !== q.certificate) return false;
    if (q.shipType && q.shipType !== "均可" && row.shipType !== "均可" && !row.shipType.includes(q.shipType)) {
      return false;
    }
    if (q.province && !row.hometown.includes(q.province)) return false;
    if (q.keyword) {
      const hay = `${row.name} ${row.position} ${row.cert} ${row.experience} ${row.shipType} ${row.hometown}`;
      if (!hay.toLowerCase().includes(q.keyword.toLowerCase())) return false;
    }
    return true;
  });
}

export function RightMainColumn({ activeSearch, onClearSearch }: RightMainColumnProps) {
  const displayedJobs = filterJobs(LATEST_JOBS, activeSearch);
  const displayedResumes = filterResumes(LATEST_RESUMES, activeSearch);

  const isJobFilterActive = activeSearch !== null && activeSearch.keytype === "comp";
  const isResumeFilterActive = activeSearch !== null && activeSearch.keytype === "pers";

  const newsTopPair = NEWS_PANELS.slice(0, 2);
  const newsBottomPair = NEWS_PANELS.slice(2, 4);

  return (
    <td width={760} align="left" valign="top">
      <table width="100%" cellPadding={0} cellSpacing={0} style={{ margin: "0 auto" }}>
        <tbody>
          <tr>
            <td height={5} />
          </tr>

          {/* Latest Recruiting Jobs Table */}
          <tr id="crewcn-jobs-section">
            <td valign="top">
              <table width={760} cellPadding={0} cellSpacing={0} className="table2" style={{ margin: "0 auto" }}>
                <tbody>
                  <tr>
                    <td valign="top">
                      <table
                        width="100%"
                        cellSpacing={0}
                        cellPadding={0}
                        border={0}
                        className="tbs"
                        style={{ margin: "0 auto", height: "26px" }}
                      >
                        <tbody>
                          <tr>
                            <td width="85%" align="left" className="m">
                              &nbsp;<strong>最新船员招聘信息</strong>
                            </td>
                            <td width="15%" align="right">
                              <a
                                href="https://www.crewcn.com/qyzp/"
                                title="更多船员招聘信息"
                                target="_blank"
                                rel="noreferrer"
                              >
                                <img
                                  src={assetUrl("/sites/crewcn/images/more8.gif")}
                                  width={49}
                                  height={11}
                                  alt="更多船员招聘"
                                />
                              </a>
                              &nbsp;
                            </td>
                          </tr>
                        </tbody>
                      </table>

                      {isJobFilterActive && activeSearch && (
                        <div className="crewcn-filter-banner">
                          <span>
                            当前职位筛选结果：共匹配 <strong>{displayedJobs.length}</strong> 条首页最新职位
                            {" · "}
                            <a
                              href={buildSourceSearchUrl(activeSearch)}
                              target="_blank"
                              rel="noreferrer"
                              style={{ color: "#0072E3", textDecoration: "underline" }}
                            >
                              前往原站查看全部结果
                            </a>
                          </span>
                          <button type="button" className="crewcn-filter-btn" onClick={onClearSearch}>
                            清除筛选
                          </button>
                        </div>
                      )}

                      <table width="100%" border={0} cellSpacing={0} cellPadding={0} style={{ margin: "0 auto" }}>
                        <tbody>
                          <tr style={{ backgroundColor: "#FFFFCC" }}>
                            <td width={43} />
                            <td width={86} height={21} align="center" className="m">
                              <strong>招聘职位</strong>
                            </td>
                            <td width={60} align="left" className="m">
                              <strong>证书</strong>
                            </td>
                            <td width={76} align="left" className="m">
                              <strong>船舶类型</strong>
                            </td>
                            <td width={84} align="center" className="m">
                              <strong>总 吨</strong>
                            </td>
                            <td width={137} align="center" className="m">
                              <strong>航&nbsp;线</strong>
                            </td>
                            <td width={207} align="left" className="m">
                              &nbsp;&nbsp;&nbsp;<strong>船员招聘企业</strong>
                            </td>
                            <td width={67} align="left" className="m">
                              发布日期
                            </td>
                          </tr>

                          {displayedJobs.length === 0 ? (
                            <tr>
                              <td colSpan={8} height={50} align="center" style={{ color: "#999999" }}>
                                首页最新18条招聘中暂无完全匹配项，可点击上方“清除筛选”或前往原站搜索全库。
                              </td>
                            </tr>
                          ) : (
                            displayedJobs.map((job) => (
                              <React.Fragment key={job.jobHref}>
                                <tr>
                                  <td height={29} align="center">
                                    <img
                                      src={assetUrl("/sites/crewcn/images/star.gif")}
                                      width={30}
                                      height={13}
                                      alt="认证企业船员招聘信息"
                                    />
                                  </td>
                                  <td align="center">
                                    <a href={job.jobHref} target="_blank" rel="noreferrer">
                                      {job.position}
                                    </a>
                                  </td>
                                  <td align="left">{job.cert}</td>
                                  <td align="left">{job.shipType}</td>
                                  <td align="center">{job.tonnage}</td>
                                  <td align="center">{job.route}</td>
                                  <td align="left">
                                    <a href={job.companyHref} target="_blank" rel="noreferrer">
                                      {job.company}
                                    </a>
                                  </td>
                                  <td align="left">{job.postedAt}</td>
                                </tr>
                                <tr>
                                  <td colSpan={8} className="dians" />
                                </tr>
                              </React.Fragment>
                            ))
                          )}

                          <tr>
                            <td height={25} align="right" colSpan={8}>
                              <a
                                href="https://www.crewcn.com/qyzp/"
                                title="海员招聘信息"
                                target="_blank"
                                rel="noreferrer"
                              >
                                <img
                                  src={assetUrl("/sites/crewcn/images/more8.gif")}
                                  width={49}
                                  height={11}
                                  alt="更多招聘信息"
                                />
                              </a>
                              &nbsp;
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

          <tr>
            <td height={8} />
          </tr>

          {/* Latest Seafarer Resumes Table */}
          <tr id="crewcn-resumes-section">
            <td valign="top">
              <table width={760} cellPadding={0} cellSpacing={0} className="table2" style={{ margin: "0 auto" }}>
                <tbody>
                  <tr>
                    <td valign="top">
                      <table
                        width="100%"
                        cellSpacing={0}
                        cellPadding={0}
                        border={0}
                        className="tbs"
                        style={{ margin: "0 auto", height: "26px" }}
                      >
                        <tbody>
                          <tr>
                            <td width="85%" align="left" className="m">
                              &nbsp;<strong>最新船员求职信息</strong>
                            </td>
                            <td width="15%" align="right">
                              <a href="https://www.crewcn.com/hyrencai/" target="_blank" rel="noreferrer">
                                <img
                                  src={assetUrl("/sites/crewcn/images/more8.gif")}
                                  width={49}
                                  height={11}
                                  alt="更多船员求职"
                                />
                              </a>
                              &nbsp;
                            </td>
                          </tr>
                        </tbody>
                      </table>

                      {isResumeFilterActive && activeSearch && (
                        <div className="crewcn-filter-banner">
                          <span>
                            当前船员筛选结果：共匹配 <strong>{displayedResumes.length}</strong> 条首页最新简历
                            {" · "}
                            <a
                              href={buildSourceSearchUrl(activeSearch)}
                              target="_blank"
                              rel="noreferrer"
                              style={{ color: "#0072E3", textDecoration: "underline" }}
                            >
                              前往原站查看全部结果
                            </a>
                          </span>
                          <button type="button" className="crewcn-filter-btn" onClick={onClearSearch}>
                            清除筛选
                          </button>
                        </div>
                      )}

                      <table width="100%" border={0} cellSpacing={0} cellPadding={0}>
                        <tbody>
                          <tr style={{ backgroundColor: "#FFFFCC" }}>
                            <td width="4%" align="center" height={21} />
                            <td width="10%" align="left" className="m">
                              姓{"\u3000"}名
                            </td>
                            <td width="6%" align="left" className="m">
                              年龄
                            </td>
                            <td width="12%" align="left" className="m">
                              应聘职位
                            </td>
                            <td width="9%" align="left" className="m">
                              <strong>证书</strong>
                            </td>
                            <td width="11%" align="left" className="m">
                              经验
                            </td>
                            <td width="12%" align="left" className="m">
                              <strong>船舶类型</strong>
                            </td>
                            <td width="13%" align="left" className="m">
                              月薪
                            </td>
                            <td width="12%" align="left" className="m">
                              籍{"\u3000"}贯
                            </td>
                            <td align="center" width="11%" className="m">
                              更新日期
                            </td>
                          </tr>

                          {displayedResumes.length === 0 ? (
                            <tr>
                              <td colSpan={10} height={50} align="center" style={{ color: "#999999" }}>
                                首页最新18条简历中暂无完全匹配项，可点击上方“清除筛选”或前往原站搜索全库。
                              </td>
                            </tr>
                          ) : (
                            displayedResumes.map((res) => (
                              <React.Fragment key={res.href}>
                                <tr>
                                  <td align="center" height={28}>
                                    <img
                                      src={assetUrl("/sites/crewcn/images/arrow_01.gif")}
                                      width={4}
                                      height={7}
                                      alt="高级船员海员推荐"
                                    />
                                  </td>
                                  <td align="left">
                                    <a href={res.href} target="_blank" rel="noreferrer">
                                      {res.name}
                                    </a>
                                  </td>
                                  <td align="left">{res.age}</td>
                                  <td align="left">{res.position}</td>
                                  <td align="left">{res.cert}</td>
                                  <td align="left">{res.experience}</td>
                                  <td align="left">{res.shipType}</td>
                                  <td align="left">{res.salary}</td>
                                  <td align="left">{res.hometown}</td>
                                  <td align="center">{res.updatedAt}</td>
                                </tr>
                                <tr>
                                  <td colSpan={10} className="dians" />
                                </tr>
                              </React.Fragment>
                            ))
                          )}

                          <tr>
                            <td height={25} align="right" colSpan={10}>
                              <a href="https://www.crewcn.com/hyrencai/" target="_blank" rel="noreferrer">
                                <img
                                  src={assetUrl("/sites/crewcn/images/more8.gif")}
                                  width={49}
                                  height={11}
                                  alt="更多海员求职"
                                />
                              </a>
                              &nbsp;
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

          <tr>
            <td height={8} />
          </tr>

          {/* 4-Panel News/Info 2x2 Grid */}
          <tr>
            <td valign="top">
              <table width={760} cellPadding={0} cellSpacing={0} style={{ margin: "0 auto" }}>
                <tbody>
                  <tr>
                    {newsTopPair.map((panel, pIdx) => (
                      <React.Fragment key={panel.heading}>
                        <td valign="top">
                          <table width={375} cellPadding={0} cellSpacing={0} style={{ margin: "0 auto" }}>
                            <tbody>
                              <tr>
                                <td className="nlft" />
                                <td className="nl7">
                                  <div className="nt2">{panel.heading}</div>
                                </td>
                                <td className="nrgt" />
                              </tr>
                            </tbody>
                          </table>
                          <table
                            width={375}
                            cellPadding={0}
                            cellSpacing={0}
                            className="table3"
                            style={{ margin: "0 auto" }}
                          >
                            <tbody>
                              {panel.items.map((item) => (
                                <tr key={item.href}>
                                  <td className="nttd">
                                    &middot;
                                    <a href={item.href} target="_blank" rel="noreferrer">
                                      {item.title}
                                    </a>
                                  </td>
                                </tr>
                              ))}
                              <tr>
                                <td align="right">
                                  <a
                                    href={panel.moreHref}
                                    target="_blank"
                                    rel="noreferrer"
                                    title={panel.moreTitle}
                                  >
                                    <img
                                      src={assetUrl("/sites/crewcn/images/more8.gif")}
                                      width={49}
                                      height={11}
                                      alt="更多"
                                    />
                                  </a>
                                  &nbsp;&nbsp;
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                        {pIdx === 0 && <td valign="top" width={10} />}
                      </React.Fragment>
                    ))}
                  </tr>

                  <tr>
                    <td colSpan={3} valign="top" height={10} />
                  </tr>

                  <tr>
                    {newsBottomPair.map((panel, pIdx) => (
                      <React.Fragment key={panel.heading}>
                        <td valign="top">
                          <table width={375} cellPadding={0} cellSpacing={0} style={{ margin: "0 auto" }}>
                            <tbody>
                              <tr>
                                <td className="nlft" />
                                <td className="nl7">
                                  <div className="nt2">{panel.heading}</div>
                                </td>
                                <td className="nrgt" />
                              </tr>
                            </tbody>
                          </table>
                          <table
                            width={375}
                            cellPadding={0}
                            cellSpacing={0}
                            className="table3"
                            style={{ margin: "0 auto" }}
                          >
                            <tbody>
                              {panel.items.map((item) => (
                                <tr key={item.href}>
                                  <td className="nttd">
                                    &middot;
                                    <a href={item.href} target="_blank" rel="noreferrer">
                                      {item.title}
                                    </a>
                                  </td>
                                </tr>
                              ))}
                              <tr>
                                <td align="right" valign="top">
                                  <a
                                    href={panel.moreHref}
                                    target="_blank"
                                    rel="noreferrer"
                                    title={panel.moreTitle}
                                  >
                                    <img
                                      src={assetUrl("/sites/crewcn/images/more8.gif")}
                                      width={49}
                                      height={11}
                                      alt="更多"
                                    />
                                  </a>
                                  &nbsp;&nbsp;
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                        {pIdx === 0 && <td valign="top" width={10} />}
                      </React.Fragment>
                    ))}
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
    </td>
  );
}
