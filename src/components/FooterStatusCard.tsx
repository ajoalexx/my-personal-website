"use client";

import React, { useSyncExternalStore } from "react";
import { BentoCard } from "@/components/BentoCard";
import { portfolioData } from "@/data/portfolio";

interface FooterStatusCardProps {
  className?: string;
}

const TIME_FORMATTER = new Intl.DateTimeFormat("en-IN", {
  timeZone: portfolioData.identity.timezone,
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

function getFormattedIstTime(): string {
  return TIME_FORMATTER.format(new Date());
}

let cachedTime = "";

function subscribeClock(onStoreChange: () => void): () => void {
  const refresh = () => {
    const next = getFormattedIstTime();
    if (next !== cachedTime) {
      cachedTime = next;
      onStoreChange();
    }
  };
  cachedTime = getFormattedIstTime();
  const id = window.setInterval(refresh, 15_000);
  return () => window.clearInterval(id);
}

function getClientClockSnapshot(): string {
  if (!cachedTime) {
    cachedTime = getFormattedIstTime();
  }
  return cachedTime;
}

function getServerClockSnapshot(): string | null {
  return null;
}

export function FooterStatusCard({ className = "" }: FooterStatusCardProps) {
  const { footer } = portfolioData;
  const localTime = useSyncExternalStore(
    subscribeClock,
    getClientClockSnapshot,
    getServerClockSnapshot
  );

  return (
    <BentoCard
      as="footer"
      surface="paper"
      delayMs={230}
      ariaLabel="Site status and copyright"
      className={`justify-center px-[clamp(12px,1.4vw,20px)] py-2 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <div className="flex items-center gap-2 text-[clamp(10.5px,0.8vw,12px)] text-[#24251F]">
          <span className="font-medium">{footer.copyright}</span>
          <span className="text-[#D2CEC2]" aria-hidden="true">
            ·
          </span>
          <span className="text-[#77776D]">{footer.location}</span>
        </div>

        <div className="flex items-center gap-2.5 text-[clamp(10px,0.78vw,11.5px)]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E2D9] bg-[#F5F3ED] px-2 py-0.5 font-medium text-[#24251F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8A9678]" />
            <span className="hidden sm:inline">{footer.status}</span>
            <span className="sm:hidden">Available</span>
          </span>

          {localTime && (
            <span className="tabular-nums font-display font-medium text-[#77776D]">
              {localTime} IST
            </span>
          )}
        </div>
      </div>
    </BentoCard>
  );
}
