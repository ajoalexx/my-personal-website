import React from "react";
import { Mail } from "lucide-react";
import { BentoCard, CardLabel } from "@/components/BentoCard";
import { portfolioData, type SocialLink } from "@/data/portfolio";

interface SocialsCardProps {
  className?: string;
}

function SocialGlyph({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </svg>
      );
    case "email":
      return <Mail className="h-4 w-4" strokeWidth={1.8} />;
  }
}

export function SocialsCard({ className = "" }: SocialsCardProps) {
  const { socials } = portfolioData;

  return (
    <BentoCard
      surface="accent"
      delayMs={210}
      ariaLabel="Social connections"
      className={`justify-between p-[clamp(12px,1.2vw,16px)] ${className}`}
    >
      <CardLabel>CONNECT</CardLabel>

      <nav aria-label="Social links" className="my-auto grid grid-cols-5 gap-1.5">
        {socials.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target={item.id === "email" ? undefined : "_blank"}
            rel={item.id === "email" ? undefined : "noopener noreferrer"}
            aria-label={`${item.label} (${item.handle})`}
            title={item.label}
            className="flex aspect-square max-h-11 w-full items-center justify-center rounded-[12px] border border-[#DFD8C8] bg-[#F5F3ED]/90 text-[#24251F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8A9678] hover:bg-[#FFFFFF] hover:text-[#5E694E]"
          >
            <SocialGlyph id={item.id} />
          </a>
        ))}
      </nav>
    </BentoCard>
  );
}
