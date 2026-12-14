"use client";

import React from "react";
import { assetUrl } from "./assets";
import { NAV_ITEMS } from "./data";

export function CrewcnHeader() {
  return (
    <table
      width={995}
      border={0}
      cellSpacing={0}
      cellPadding={0}
      style={{ margin: "0 auto", height: "37px" }}
    >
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
  );
}
