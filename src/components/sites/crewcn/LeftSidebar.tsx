"use client";

import React, { useState } from "react";
import { assetUrl } from "./assets";
import {
  DOWNLOAD_ITEMS,
  FAQ_ITEMS,
  RECOMMENDED_JOBS,
  RECOMMENDED_SEAFARERS,
  SEARCH_OPTIONS,
} from "./data";

export interface SearchQuery {
  position: string;
  certificate: string;
  shipType: string;
  province: string;
  publishTime: string;
  keyword: string;
  keytype: "comp" | "pers";
}

interface LeftSidebarProps {
  onSearch: (query: SearchQuery) => void;
}

export function LeftSidebar({ onSearch }: LeftSidebarProps) {
  const [position, setPosition] = useState("");
  const [certificate, setCertificate] = useState("");
  const [shipType, setShipType] = useState("");
  const [province, setProvince] = useState("");
  const [publishTime, setPublishTime] = useState("");
  const [keyword, setKeyword] = useState("");
  const [keytype, setKeytype] = useState<"comp" | "pers">("comp");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch({
      position,
      certificate,
      shipType,
      province,
      publishTime,
      keyword: keyword.trim(),
      keytype,
    });
  };

  return (
    <td width={230} align="left" valign="top">
      <table width={230} cellPadding={0} cellSpacing={0} style={{ margin: "0 auto" }}>
        <tbody>
          <tr>
            <td height={5} />
          </tr>

          {/* Search Box (.searimg) */}
          <tr>
            <td valign="top">
              <table width={230} cellSpacing={0} cellPadding={0} className="table2">
                <tbody>
                  <tr>
                    <td className="searimg">&nbsp;</td>
                  </tr>
                  <tr>
                    <td valign="top">
                      <form name="thisform" onSubmit={handleSubmit}>
                        <table
                          width="100%"
                          border={0}
                          cellSpacing={0}
                          cellPadding={0}
                          style={{ margin: "0 auto" }}
                        >
                          <tbody>
                            <tr>
                              <td colSpan={2} height={28} align="center">
                                职能职位：
                                <select
                                  className="form"
                                  name="szhiwei"
                                  style={{ width: "120px" }}
                                  value={position}
                                  onChange={(e) => setPosition(e.target.value)}
                                >
                                  {SEARCH_OPTIONS.positions.map((opt, idx) => (
                                    <option key={`pos-${idx}-${opt.value}`} value={opt.value}>
                                      {opt.label}
                                    </option>
                                  ))}
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <td colSpan={2} height={28} align="center">
                                证书等级：
                                <select
                                  className="form"
                                  name="area"
                                  style={{ width: "120px" }}
                                  value={certificate}
                                  onChange={(e) => setCertificate(e.target.value)}
                                >
                                  {SEARCH_OPTIONS.certificates.map((opt, idx) => (
                                    <option key={`cert-${idx}-${opt.value}`} value={opt.value}>
                                      {opt.label}
                                    </option>
                                  ))}
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <td colSpan={2} height={28} align="center">
                                船舶类型：
                                <select
                                  className="form"
                                  name="zhiwu"
                                  style={{ width: "120px" }}
                                  value={shipType}
                                  onChange={(e) => setShipType(e.target.value)}
                                >
                                  {SEARCH_OPTIONS.shipTypes.map((opt, idx) => (
                                    <option key={`ship-${idx}-${opt.value}`} value={opt.value}>
                                      {opt.label}
                                    </option>
                                  ))}
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <td colSpan={2} height={28} align="center">
                                所在地区：
                                <select
                                  className="form"
                                  name="province"
                                  style={{ width: "120px" }}
                                  value={province}
                                  onChange={(e) => setProvince(e.target.value)}
                                >
                                  {SEARCH_OPTIONS.provinces.map((opt, idx) => (
                                    <option key={`prov-${idx}-${opt.value}`} value={opt.value}>
                                      {opt.label}
                                    </option>
                                  ))}
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <td colSpan={2} height={28} align="center">
                                发布时间：
                                <select
                                  className="form"
                                  name="shijian"
                                  style={{ width: "120px" }}
                                  value={publishTime}
                                  onChange={(e) => setPublishTime(e.target.value)}
                                >
                                  {SEARCH_OPTIONS.publishTimes.map((opt, idx) => (
                                    <option key={`time-${idx}-${opt.value}`} value={opt.value}>
                                      {opt.label}
                                    </option>
                                  ))}
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <td colSpan={2} height={28} align="center">
                                {"\u3000"}关键词：
                                <input
                                  className="formsh"
                                  maxLength={20}
                                  name="key"
                                  value={keyword}
                                  onChange={(e) => setKeyword(e.target.value)}
                                />
                              </td>
                            </tr>
                            <tr>
                              <td height={28} align="center">
                                <input
                                  type="radio"
                                  name="keytype"
                                  value="comp"
                                  checked={keytype === "comp"}
                                  onChange={() => setKeytype("comp")}
                                  id="zw_cz"
                                  style={{ verticalAlign: "middle" }}
                                />
                                <label htmlFor="zw_cz" style={{ cursor: "pointer" }}>
                                  职位搜索
                                </label>
                              </td>
                              <td align="center">
                                <input
                                  type="radio"
                                  name="keytype"
                                  value="pers"
                                  checked={keytype === "pers"}
                                  onChange={() => setKeytype("pers")}
                                  id="rc_cz"
                                  style={{ verticalAlign: "middle" }}
                                />
                                <label htmlFor="rc_cz" style={{ cursor: "pointer" }}>
                                  船员搜索
                                </label>
                              </td>
                            </tr>
                            <tr>
                              <td height={38} colSpan={2} align="center">
                                <button
                                  type="submit"
                                  aria-label="立即查找"
                                  style={{
                                    border: 0,
                                    padding: 0,
                                    background: "transparent",
                                    cursor: "pointer",
                                  }}
                                >
                                  <img src={assetUrl("/sites/crewcn/images/web_sea.gif")} alt="立即查找" />
                                </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </form>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>

          <tr>
            <td height={3} />
          </tr>

          {/* Recommended Jobs */}
          <tr>
            <td valign="top">
              <table width="100%" cellPadding={0} cellSpacing={0} className="table2" style={{ margin: "0 auto" }}>
                <tbody>
                  <tr>
                    <td>
                      <table width="100%" border={0} cellSpacing={0} cellPadding={0} className="tbs" style={{ height: "26px" }}>
                        <tbody>
                          <tr>
                            <td width="85%" height={26} className="m">
                              &nbsp;<strong>推荐企业船员招聘</strong>
                            </td>
                            <td width="15%">
                              <strong>
                                <a
                                  href="https://www.crewcn.com/qyzp/vipzhaopin.asp"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <img
                                    src={assetUrl("/sites/crewcn/images/more8.gif")}
                                    width={49}
                                    height={11}
                                    alt="推荐企业船员招聘信息"
                                  />
                                </a>
                              </strong>
                            </td>
                          </tr>
                        </tbody>
                      </table>

                      <table width="100%" border={0} cellPadding={0} cellSpacing={0}>
                        <tbody>
                          {RECOMMENDED_JOBS.map((item) => (
                            <tr key={item.href}>
                              <td height={27}>
                                &middot;
                                <a href={item.href} target="_blank" rel="noreferrer">
                                  {item.text}
                                </a>
                                &nbsp;
                                <span style={{ color: item.badgeColor }}>{item.badge}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>

          <tr>
            <td height={5} />
          </tr>

          {/* Recommended Seafarers */}
          <tr>
            <td>
              <table width="100%" cellPadding={0} cellSpacing={0} className="table2" style={{ margin: "0 auto" }}>
                <tbody>
                  <tr>
                    <td>
                      <table width="100%" border={0} cellSpacing={0} cellPadding={0} className="tbs" style={{ height: "26px" }}>
                        <tbody>
                          <tr>
                            <td width="85%" height={26} className="m">
                              &nbsp;<strong>高级船员推荐</strong>
                            </td>
                            <td width="15%">
                              <a
                                href="https://www.crewcn.com/hyrencai/viphyrencai.asp"
                                target="_blank"
                                rel="noreferrer"
                              >
                                <img
                                  src={assetUrl("/sites/crewcn/images/more8.gif")}
                                  width={49}
                                  height={11}
                                  alt="更多海员求职信息"
                                />
                              </a>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <table width="100%" border={0} cellPadding={0} cellSpacing={0}>
                        <tbody>
                          {RECOMMENDED_SEAFARERS.map((item) => (
                            <tr key={item.href}>
                              <td height={28}>
                                &middot;
                                <a href={item.href} target="_blank" rel="noreferrer">
                                  {item.text}
                                </a>
                                &nbsp;
                                <span style={{ color: item.badgeColor }}>{item.badge}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>

          <tr>
            <td height={5} />
          </tr>

          {/* Downloads */}
          <tr>
            <td>
              <table width="100%" cellPadding={0} cellSpacing={0} className="table2" style={{ margin: "0 auto" }}>
                <tbody>
                  <tr>
                    <td>
                      <table width="100%" border={0} cellSpacing={0} cellPadding={0} className="tbs" style={{ height: "26px" }}>
                        <tbody>
                          <tr>
                            <td height={26} className="m">
                              &nbsp;<strong>常用资料下载</strong>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <table width="100%" border={0} cellPadding={0} cellSpacing={0}>
                        <tbody>
                          {DOWNLOAD_ITEMS.map((item) => (
                            <tr key={item.href}>
                              <td height={27}>
                                &middot;
                                <a href={item.href} title={item.title} target="_blank" rel="noreferrer">
                                  {item.display}
                                </a>
                              </td>
                            </tr>
                          ))}
                          <tr>
                            <td align="right" height={20}>
                              <a href="https://www.crewcn.com/download/" target="_blank" rel="noreferrer">
                                <img
                                  src={assetUrl("/sites/crewcn/images/more8.gif")}
                                  width={49}
                                  height={11}
                                  alt="船员资料下载"
                                />
                              </a>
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
            <td height={5} />
          </tr>

          {/* FAQ */}
          <tr>
            <td>
              <table width="100%" cellPadding={0} cellSpacing={0} className="table2" style={{ margin: "0 auto" }}>
                <tbody>
                  <tr>
                    <td>
                      <table width="100%" border={0} cellSpacing={0} cellPadding={0} className="tbs" style={{ height: "26px" }}>
                        <tbody>
                          <tr>
                            <td height={26} className="m">
                              &nbsp;<strong>船员招聘求职常见问题</strong>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <table width="100%" border={0} cellPadding={0} cellSpacing={0}>
                        <tbody>
                          {FAQ_ITEMS.map((item) => (
                            <tr key={item.href}>
                              <td height={27}>
                                &middot;
                                <a href={item.href} title={item.title} target="_blank" rel="noreferrer">
                                  {item.display}
                                </a>
                              </td>
                            </tr>
                          ))}
                          <tr>
                            <td align="right" height={20}>
                              <a
                                href="https://www.crewcn.com/rcnew.asp?typeid=2"
                                target="_blank"
                                rel="noreferrer"
                              >
                                <img
                                  src={assetUrl("/sites/crewcn/images/more8.gif")}
                                  width={49}
                                  height={11}
                                  alt="更多船员招聘问题"
                                />
                              </a>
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
    </td>
  );
}
