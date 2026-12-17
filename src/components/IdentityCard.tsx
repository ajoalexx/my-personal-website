import Image from "next/image";
import { MapPin } from "lucide-react";
import { BentoCard } from "@/components/BentoCard";
import { SignatureMark } from "@/components/SignatureMark";
import { portfolioData } from "@/data/portfolio";

interface IdentityCardProps {
  className?: string;
}

export function IdentityCard({ className = "" }: IdentityCardProps) {
  const { identity, profile } = portfolioData;

  return (
    <BentoCard
      as="header"
      surface="primary"
      delayMs={40}
      ariaLabel="Introduction"
      className={`justify-between p-[clamp(12px,1.55vw,24px)] ${className}`}
    >
      {/* Top row: availability pill + small decorative portrait */}
      <div className="flex items-start justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E2D9] bg-[#F5F3ED] px-2 py-0.5 sm:gap-2 sm:px-2.5 sm:py-1">
          <span className="relative flex h-2 w-2 items-center justify-center">
            <span className="olive-ping absolute inline-flex h-full w-full rounded-full bg-[#8A9678]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8A9678]" />
          </span>
          <span className="font-display text-[8.5px] font-semibold uppercase tracking-[0.12em] text-[#24251F] sm:text-[9.5px] sm:tracking-[0.14em]">
            {identity.availability}
          </span>
        </div>

        <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-[10px] border border-[#E5E2D9] bg-[#E8E2D5] transition-transform duration-300 group-hover:scale-[1.04] sm:h-10 sm:w-10 sm:rounded-[12px]">
          {profile.imageSrc ? (
            <Image
              src={profile.imageSrc}
              alt={profile.imageAlt}
              fill
              sizes="40px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#E8E2D5]">
              <span className="font-serif text-[12px] font-medium italic tracking-tight text-[#24251F] sm:text-[13px]">
                Aa
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main editorial headline + subtitle + intro */}
      <div className="my-auto flex flex-col gap-[clamp(4px,0.8vh,12px)] py-0.5">
        <div>
          <h1 className="font-display text-[clamp(1.35rem,2.7vw,2.75rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#24251F]">
            {identity.greeting}{" "}
            <span className="font-serif font-medium italic text-[#24251F]">
              {identity.firstName}
            </span>
          </h1>
          <p className="mt-1 font-display text-[clamp(0.74rem,1.02vw,1rem)] font-medium tracking-[-0.01em] text-[#8A9678]">
            {identity.role}
          </p>
        </div>

        <p className="line-clamp-3 max-w-[38ch] text-[clamp(0.72rem,0.92vw,0.92rem)] leading-[1.45] text-[#77776D] sm:line-clamp-none sm:leading-[1.52]">
          {identity.intro}
        </p>
      </div>

      {/* Bottom row: location + personal signature */}
      <div className="flex items-end justify-between gap-2 border-t border-[#E5E2D9]/80 pt-2">
        <div className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#77776D] sm:gap-1.5 sm:text-[11.5px]">
          <MapPin className="h-3 w-3 text-[#8A9678] sm:h-3.5 sm:w-3.5" strokeWidth={1.8} />
          <span>{identity.location}</span>
        </div>

        <SignatureMark className="h-5 w-16 text-[#24251F]/80 transition-opacity duration-300 group-hover:text-[#24251F] sm:h-6 sm:w-22" />
      </div>
    </BentoCard>
  );
}
