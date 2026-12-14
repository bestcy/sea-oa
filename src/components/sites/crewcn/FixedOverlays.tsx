"use client";

import React from "react";
import { assetUrl } from "./assets";

export function FixedOverlays() {
  const handleScrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="returnTop" className="totop">
      <a rel="nofollow" href="#top" onClick={handleScrollTop} title="返回顶部">
        <img src={assetUrl("/sites/crewcn/images/returnTop.gif")} width={22} height={82} alt="返回顶部" />
      </a>
    </div>
  );
}
