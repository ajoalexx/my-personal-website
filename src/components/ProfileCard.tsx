import Image from "next/image";
import { Aperture } from "lucide-react";
import { BentoCard } from "@/components/BentoCard";
import { portfolioData } from "@/data/portfolio";

interface ProfileCardProps {
  className?: string;
}

export function ProfileCard({ className = "" }: ProfileCardProps) {
  const { profile } = portfolioData;

  return (
    <BentoCard
      surface="accent"
      delayMs={90}
      ariaLabel="Profile photograph"
      className={`p-2.5 ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[14px] border border-[#DFD8C8] bg-[#E8E2D5]">
        {profile.imageSrc ? (
          <Image
            src={profile.imageSrc}
            alt={profile.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 45vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          /* Editorial warm natural-light portrait frame placeholder — easy to swap via portfolioData.profile.imageSrc */
          <div className="relative flex h-full w-full flex-col justify-between p-3.5 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
            {/* Warm sunlit architectural shadow lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#F5F3ED]/60 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  "linear-gradient(125deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0) 52%, rgba(36,37,31,0.03) 100%)",
              }}
            />

            {/* Viewfinder crop corners */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-display text-[9px] font-semibold uppercase tracking-[0.16em] text-[#77776D]">
                {profile.frameMeta}
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#24251F]/10 bg-[#F5F3ED]/80 text-[#77776D]">
                <Aperture className="h-3 w-3" strokeWidth={1.7} />
              </span>
            </div>

            {/* Minimal centered studio frame marker */}
            <div className="relative z-10 mx-auto my-auto flex flex-col items-center text-center">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#24251F]/12 bg-[#F5F3ED]/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                <span className="font-serif text-[22px] italic tracking-tight text-[#24251F]">
                  A.A
                </span>
              </div>
              <span className="mt-2 font-display text-[10px] font-medium tracking-[0.08em] text-[#77776D]">
                Portrait Frame
              </span>
            </div>

            {/* Subtle bottom spacer for caption */}
            <div className="h-6" />
          </div>
        )}

        {/* Minimal caption pill */}
        <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 z-20 flex items-center justify-between rounded-[11px] border border-[#E5E2D9]/80 bg-[#FFFFFF]/88 px-2.5 py-1.5 backdrop-blur-xs">
          <span className="truncate text-[11px] font-medium text-[#24251F]">
            {profile.caption}
          </span>
          <span className="ml-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A9678]" />
        </div>
      </div>
    </BentoCard>
  );
}
