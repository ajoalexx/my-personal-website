import React from "react";
import type { SurfaceTone } from "@/data/portfolio";

interface BentoCardProps {
  children: React.ReactNode;
  surface?: SurfaceTone;
  className?: string;
  delayMs?: number;
  as?: "article" | "section" | "header" | "footer" | "aside";
  ariaLabel?: string;
}

const SURFACE_MAP: Record<SurfaceTone, string> = {
  primary: "bg-[#FFFFFF] border-[#E5E2D9]",
  secondary: "bg-[#ECEAE2] border-[#E2DFD5]",
  accent: "bg-[#E8E2D5] border-[#DFD8C8]",
  paper: "bg-[#FAF8F4] border-[#E5E2D9]",
};

export function BentoCard({
  children,
  surface = "primary",
  className = "",
  delayMs = 0,
  as: Tag = "section",
  ariaLabel,
}: BentoCardProps) {
  return (
    <Tag
      aria-label={ariaLabel}
      style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}
      className={[
        "bento-enter group relative flex min-h-0 flex-col overflow-hidden rounded-[20px] border",
        "shadow-[0_1px_2px_rgba(36,37,31,0.03),0_8px_24px_rgba(36,37,31,0.025)]",
        "transition-[transform,box-shadow,border-color] duration-300 ease-out",
        "hover:-translate-y-[2px] hover:border-[#D6D2C6] hover:shadow-[0_4px_12px_rgba(36,37,31,0.05),0_14px_30px_rgba(36,37,31,0.04)]",
        SURFACE_MAP[surface],
        className,
      ].join(" ")}
    >
      {children}
    </Tag>
  );
}

interface CardLabelProps {
  children: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export function CardLabel({ children, rightSlot }: CardLabelProps) {
  return (
    <div className="flex shrink-0 items-center justify-between gap-2">
      <span className="font-display text-[10px] font-semibold uppercase tracking-[0.15em] text-[#77776D]">
        {children}
      </span>
      {rightSlot}
    </div>
  );
}
