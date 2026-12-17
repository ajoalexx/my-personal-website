"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { BentoCard, CardLabel } from "@/components/BentoCard";
import { portfolioData } from "@/data/portfolio";

interface ContactCardProps {
  className?: string;
}

export function ContactCard({ className = "" }: ContactCardProps) {
  const { contact } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = contact.email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <BentoCard
      surface="accent"
      delayMs={200}
      ariaLabel="Contact"
      className={`justify-between p-[clamp(12px,1.4vw,20px)] ${className}`}
    >
      <CardLabel
        rightSlot={
          <span className="h-2 w-2 rounded-full bg-[#8A9678]" aria-hidden="true" />
        }
      >
        CONTACT
      </CardLabel>

      <div className="my-auto flex flex-col gap-0.5 py-0.5">
        <p className="font-display text-[clamp(0.84rem,1.08vw,1.08rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-[#24251F]">
          {contact.headline}
        </p>
        <p className="font-serif text-[clamp(0.88rem,1.12vw,1.15rem)] italic leading-[1.2] text-[#5D6650]">
          {contact.subheadline}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <a
          href={`mailto:${contact.email}`}
          className="inline-flex flex-1 items-center justify-center gap-1 rounded-[10px] bg-[#24251F] px-2.5 py-1.5 font-display text-[11px] font-medium text-[#F5F3ED] transition-colors duration-200 hover:bg-[#3A3B32]"
        >
          <span className="truncate">{contact.ctaLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </a>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
          className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-[10px] border border-[#D4CEBE] bg-[#F5F3ED] px-2.5 py-1.5 font-display text-[11px] font-medium text-[#24251F] transition-colors duration-200 hover:border-[#8A9678] hover:bg-[#FFFFFF]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#6E7D58]" />
              <span className="text-[#5E694E]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#77776D]" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </BentoCard>
  );
}
