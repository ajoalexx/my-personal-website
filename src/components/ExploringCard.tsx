import { Sparkles } from "lucide-react";
import { BentoCard, CardLabel } from "@/components/BentoCard";
import { portfolioData } from "@/data/portfolio";

interface ExploringCardProps {
  className?: string;
}

export function ExploringCard({ className = "" }: ExploringCardProps) {
  const { exploring } = portfolioData;

  return (
    <BentoCard
      surface="primary"
      delayMs={190}
      ariaLabel="Currently exploring"
      className={`justify-between p-[clamp(12px,1.3vw,18px)] ${className}`}
    >
      <CardLabel
        rightSlot={
          <Sparkles className="h-3.5 w-3.5 text-[#8A9678]" strokeWidth={1.8} />
        }
      >
        EXPLORING
      </CardLabel>

      <ul className="my-auto flex flex-col gap-1.5 md:grid md:grid-cols-2 md:gap-x-2 md:gap-y-1 lg:flex lg:flex-col lg:gap-2">
        {exploring.map((topic) => (
          <li
            key={topic}
            className="flex items-center gap-1.5 text-[clamp(10.5px,0.85vw,0.84rem)] font-medium text-[#24251F]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A9678]" />
            <span className="truncate leading-[1.25] lg:whitespace-normal">
              {topic}
            </span>
          </li>
        ))}
      </ul>
    </BentoCard>
  );
}
