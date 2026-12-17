import { BentoCard, CardLabel } from "@/components/BentoCard";
import { portfolioData } from "@/data/portfolio";

interface ExperienceCardProps {
  className?: string;
}

export function ExperienceCard({ className = "" }: ExperienceCardProps) {
  const { experience } = portfolioData;

  return (
    <BentoCard
      surface="secondary"
      delayMs={150}
      ariaLabel="Experience"
      className={`justify-between p-[clamp(14px,1.4vw,20px)] ${className}`}
    >
      <CardLabel
        rightSlot={
          <span className="rounded-full border border-[#DFD8C8] bg-[#F5F3ED] px-2 py-0.5 font-display text-[9.5px] font-semibold tracking-[0.08em] text-[#24251F]">
            {experience.yearsTotal}
          </span>
        }
      >
        EXPERIENCE
      </CardLabel>

      <ol className="relative my-auto flex flex-col gap-3 pl-3.5 before:absolute before:bottom-1.5 before:left-[3px] before:top-1.5 before:w-px before:bg-[#D5D1C5]">
        {experience.items.map((item) => (
          <li key={item.id} className="relative flex flex-col gap-0.5">
            <span
              aria-hidden="true"
              className={[
                "absolute -left-3.5 top-1.5 h-[7px] w-[7px] rounded-full border",
                item.current
                  ? "border-[#8A9678] bg-[#8A9678]"
                  : "border-[#77776D] bg-[#ECEAE2]",
              ].join(" ")}
            />
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="truncate font-display text-[clamp(0.8rem,0.92vw,0.92rem)] font-semibold text-[#24251F]">
                {item.role}
              </h3>
              <span className="shrink-0 text-[10px] font-medium text-[#77776D]">
                {item.period}
              </span>
            </div>
            <p className="truncate text-[clamp(0.72rem,0.8vw,0.8rem)] text-[#77776D]">
              {item.company}
            </p>
          </li>
        ))}
      </ol>
    </BentoCard>
  );
}
