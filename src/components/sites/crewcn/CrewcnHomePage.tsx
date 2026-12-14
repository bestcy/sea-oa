"use client";

import React, { useState } from "react";
import "./crewcn.css";
import { CrewcnHeader } from "./CrewcnHeader";
import { FixedOverlays } from "./FixedOverlays";
import { FriendLinksAndFooter } from "./FriendLinksAndFooter";
import { LeftSidebar, type SearchQuery } from "./LeftSidebar";
import { RightMainColumn } from "./RightMainColumn";

export function CrewcnHomePage() {
  const [activeSearch, setActiveSearch] = useState<SearchQuery | null>(null);

  const handleSearch = (query: SearchQuery) => {
    const hasFilter =
      Boolean(query.position) ||
      Boolean(query.certificate) ||
      Boolean(query.shipType) ||
      Boolean(query.province) ||
      Boolean(query.publishTime) ||
      Boolean(query.keyword);
    setActiveSearch(hasFilter ? query : null);

    const targetId = query.keytype === "comp" ? "crewcn-jobs-section" : "crewcn-resumes-section";
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div id="top" className="crewcn-root">
      <table
        width={1000}
        cellPadding={0}
        cellSpacing={0}
        border={0}
        style={{ margin: "0 auto", backgroundColor: "#FFFFFF" }}
      >
        <tbody>
          <tr>
            <td>
              <CrewcnHeader />

              <table width={995} cellPadding={0} cellSpacing={0} border={0} style={{ margin: "0 auto" }}>
                <tbody>
                  <tr>
                    <LeftSidebar onSearch={handleSearch} />
                    <td valign="top" width={5} />
                    <RightMainColumn
                      activeSearch={activeSearch}
                      onClearSearch={() => setActiveSearch(null)}
                    />
                  </tr>

                  <tr>
                    <td colSpan={3} height={5} />
                  </tr>
                </tbody>
              </table>

              <FriendLinksAndFooter />
              <FixedOverlays />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
