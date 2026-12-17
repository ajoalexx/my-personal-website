"use client";

import React, { useState } from "react";
import { BentoCard } from "@/components/BentoCard";
import { portfolioData } from "@/data/portfolio";

type TabId = "about" | "exp" | "lab";

export function MobileContextCard({ className = "" }: { className?: string }) {
  const [tab, setTab] = useState<TabId>("about");
  const { about, experience, exploring } = portfolioData;

  return (
    <BentoCard
      surface="secondary"
      delayMs={140}
      ariaLabel="About, experience, and explorations"
      className={`justify-between gap-1.5 p-3 ${className}`}
    >
      <div
        role="tablist"
        aria-label="Profile details"
        className="flex shrink-0 items-center gap-1 rounded-full border border-[#DFD8C8] bg-[#F5F3ED] p-0.5"
      >
        {(
          [
            { id: "about", label: "About" },
            { id: "exp", label: "Exp" },
            { id: "lab", label: "Lab" },
          ] as const
        ).map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={[
                "flex-1 cursor-pointer rounded-full py-0.5 font-display text-[9.5px] font-semibold transition-colors",
                active
                  ? "bg-[#24251F] text-[#FFFFFF]"
                  : "text-[#77776D] hover:text-[#24251F]",
              ].join(" ")}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="my-auto min-h-0 overflow-hidden">
        {tab === "about" && (
          <p className="text-[11px] leading-[1.45] text-[#24251F] line-clamp-5">
            {about.copy}
          </p>
        )}

        {tab === "exp" && (
          <div className="space-y-1.5">
            {experience.items.map((item) => (
              <div key={item.id} className="flex flex-col">
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate font-display text-[11px] font-semibold text-[#24251F]">
                    {item.role}
                  </span>
                  <span className="shrink-0 text-[9.5px] text-[#77776D]">
                    {item.period.split(" ")[0]}
                  </span>
                </div>
                <span className="truncate text-[10px] text-[#77776D]">
                  {item.company}
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === "lab" && (
          <ul className="space-y-1">
            {exploring.map((topic) => (
              <li
                key={topic}
                className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#24251F]"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A9678]" />
                <span className="truncate">{topic}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </BentoCard>
  );
}
