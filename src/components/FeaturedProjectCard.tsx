"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BentoCard } from "@/components/BentoCard";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

interface FeaturedProjectCardProps {
  className?: string;
}

function ProjectVisualPreview({ variant }: { variant: ProjectItem["previewVariant"] }) {
  if (variant === "mobile") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#ECEAE2] px-3 py-1.5 sm:px-4 sm:py-3">
        <div className="flex h-full w-[min(190px,78%)] flex-col justify-between rounded-[14px] border border-[#DFD8C8] bg-[#FFFFFF] p-2.5 shadow-[0_6px_18px_rgba(36,37,31,0.06)] transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <div className="flex items-center justify-between">
            <span className="h-1.5 w-8 rounded-full bg-[#E5E2D9]" />
            <span className="h-2 w-2 rounded-full bg-[#8A9678]" />
          </div>
          <div className="my-auto space-y-1.5">
            <div className="flex items-center justify-between rounded-[8px] bg-[#F5F3ED] px-2 py-1.5">
              <span className="h-1.5 w-14 rounded-full bg-[#24251F]/70" />
              <span className="h-1.5 w-5 rounded-full bg-[#8A9678]" />
            </div>
            <div className="flex items-center justify-between rounded-[8px] bg-[#F5F3ED] px-2 py-1.5">
              <span className="h-1.5 w-11 rounded-full bg-[#24251F]/40" />
              <span className="h-1.5 w-4 rounded-full bg-[#D2CEC2]" />
            </div>
          </div>
          <div className="flex gap-1">
            <span className="h-1 w-full rounded-full bg-[#8A9678]" />
            <span className="h-1 w-1/3 rounded-full bg-[#E5E2D9]" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "local-ai") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#ECEAE2] p-1.5 sm:p-3">
        <div className="grid h-full w-full grid-cols-12 gap-2 rounded-[12px] border border-[#DFD8C8] bg-[#FAF8F4] p-2.5 shadow-[0_6px_18px_rgba(36,37,31,0.04)] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <div className="col-span-4 flex flex-col justify-between rounded-[8px] bg-[#ECEAE2] p-2">
            <div className="space-y-1.5">
              <span className="block h-1.5 w-3/4 rounded-full bg-[#24251F]/65" />
              <span className="block h-1.5 w-1/2 rounded-full bg-[#77776D]/45" />
            </div>
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#8A9678]" />
              <span className="h-1.5 w-8 rounded-full bg-[#77776D]/50" />
            </div>
          </div>
          <div className="col-span-8 flex flex-col justify-between rounded-[8px] border border-[#E5E2D9] bg-[#FFFFFF] p-2">
            <div className="flex items-center justify-between">
              <span className="h-1.5 w-16 rounded-full bg-[#24251F]/70" />
              <span className="rounded bg-[#8A9678]/18 px-1.5 py-0.5 text-[8px] font-semibold text-[#5E694E]">
                LOCAL
              </span>
            </div>
            <div className="flex items-end gap-1.5 pt-2">
              <span className="h-4 w-full rounded-[3px] bg-[#E8E2D5]" />
              <span className="h-7 w-full rounded-[3px] bg-[#8A9678]/45" />
              <span className="h-9 w-full rounded-[3px] bg-[#8A9678]" />
              <span className="h-6 w-full rounded-[3px] bg-[#E8E2D5]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#ECEAE2] p-1.5 sm:p-3">
      <div className="flex h-full w-full flex-col justify-between rounded-[12px] border border-[#DFD8C8] bg-[#FFFFFF] p-2.5 shadow-[0_6px_18px_rgba(36,37,31,0.045)] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-1.5">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D8D3C6]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#D8D3C6]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#8A9678]" />
          </div>
          <span className="h-1.5 w-14 rounded-full bg-[#ECEAE2]" />
        </div>
        <div className="grid flex-1 grid-cols-12 gap-2 pt-2">
          <div className="col-span-4 flex flex-col gap-1.5 rounded-[7px] bg-[#F5F3ED] p-2">
            <span className="h-1.5 w-full rounded-full bg-[#24251F]/65" />
            <span className="h-1.5 w-4/5 rounded-full bg-[#77776D]/35" />
            <span className="mt-auto h-4 w-full rounded-[5px] bg-[#8A9678]/25" />
          </div>
          <div className="col-span-8 flex flex-col justify-between rounded-[7px] border border-[#E5E2D9]/80 bg-[#FAF8F4] p-2">
            <div className="space-y-1.5">
              <span className="block h-2 w-2/3 rounded-full bg-[#24251F]/80" />
              <span className="block h-1.5 w-full rounded-full bg-[#77776D]/35" />
              <span className="block h-1.5 w-5/6 rounded-full bg-[#77776D]/30" />
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="rounded-full bg-[#E8E2D5] px-2 py-0.5 text-[8px] font-medium text-[#24251F]">
                Spec v2.4
              </span>
              <span className="h-2 w-10 rounded-full bg-[#8A9678]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturedProjectCard({ className = "" }: FeaturedProjectCardProps) {
  const { projects } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const project = projects[activeIndex] ?? projects[0];

  return (
    <BentoCard
      surface="primary"
      delayMs={110}
      ariaLabel="Featured projects"
      className={`justify-between gap-2.5 p-[clamp(14px,1.45vw,22px)] ${className}`}
    >
      {/* Header: Category + Project switcher */}
      <div className="flex shrink-0 items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-display text-[10px] font-semibold uppercase tracking-[0.15em] text-[#77776D]">
            FEATURED WORK
          </span>
          <span className="rounded-full bg-[#ECEAE2] px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#5D6650]">
            {project.category}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Select project"
          className="flex items-center gap-1 rounded-full border border-[#E5E2D9] bg-[#F5F3ED] p-0.5"
        >
          {projects.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={[
                  "cursor-pointer rounded-full px-2 py-0.5 font-display text-[9.5px] font-semibold transition-colors duration-200",
                  isActive
                    ? "bg-[#24251F] text-[#FFFFFF]"
                    : "text-[#77776D] hover:text-[#24251F]",
                ].join(" ")}
              >
                0{idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual preview canvas */}
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.name}`}
        className="relative min-h-0 flex-1 overflow-hidden rounded-[14px] border border-[#E5E2D9]"
      >
        <ProjectVisualPreview variant={project.previewVariant} />
      </a>

      {/* Project info & stack */}
      <div className="flex shrink-0 flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-display text-[clamp(0.95rem,1.2vw,1.2rem)] font-semibold tracking-[-0.02em] text-[#24251F] transition-colors hover:text-[#8A9678]"
          >
            <span>{project.name}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <span className="font-display text-[10px] font-medium text-[#77776D]">
            {project.year}
          </span>
        </div>

        <p className="line-clamp-1 text-[clamp(0.76rem,0.86vw,0.85rem)] text-[#77776D]">
          {project.description}
        </p>

        <div className="flex flex-wrap items-center gap-1 pt-0.5">
          {project.stack.map((tech, idx) => (
            <span
              key={tech}
              className={[
                "rounded-md border border-[#E5E2D9] bg-[#F5F3ED] px-1.5 py-0.5 text-[10px] font-medium text-[#24251F]",
                idx >= 3 ? "hidden sm:inline-flex" : "",
              ].join(" ")}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </BentoCard>
  );
}
