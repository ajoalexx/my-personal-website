import { BentoCard, CardLabel } from "@/components/BentoCard";
import { portfolioData } from "@/data/portfolio";

interface AboutCardProps {
  className?: string;
}

export function AboutCard({ className = "" }: AboutCardProps) {
  const { about } = portfolioData;

  return (
    <BentoCard
      surface="secondary"
      delayMs={130}
      ariaLabel="About me"
      className={`justify-between p-[clamp(14px,1.4vw,20px)] ${className}`}
    >
      <CardLabel
        rightSlot={
          <span className="font-serif text-[14px] italic text-[#8A9678]">
            01
          </span>
        }
      >
        {about.label}
      </CardLabel>

      <p className="my-auto text-[clamp(0.79rem,0.94vw,0.93rem)] leading-[1.54] text-[#24251F]">
        {about.copy}
      </p>
    </BentoCard>
  );
}
