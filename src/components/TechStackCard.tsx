import { BentoCard, CardLabel } from "@/components/BentoCard";
import { portfolioData, type TechItem } from "@/data/portfolio";

interface TechStackCardProps {
  className?: string;
}

function TechDot({ group }: { group: TechItem["group"] }) {
  const colorMap: Record<TechItem["group"], string> = {
    ui: "bg-[#8A9678]",
    mobile: "bg-[#B59E7A]",
    backend: "bg-[#6E7D63]",
    core: "bg-[#24251F]/65",
  };
  return <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${colorMap[group]}`} />;
}

export function TechStackCard({ className = "" }: TechStackCardProps) {
  const { techStack } = portfolioData;

  return (
    <BentoCard
      surface="primary"
      delayMs={170}
      ariaLabel="Technology stack"
      className={`justify-between p-[clamp(10px,1.35vw,20px)] ${className}`}
    >
      <CardLabel
        rightSlot={
          <span className="hidden font-display text-[10px] font-medium text-[#77776D] sm:inline">
            {String(techStack.length).padStart(2, "0")} TOOLS
          </span>
        }
      >
        TECH STACK
      </CardLabel>

      <ul className="my-auto flex flex-wrap gap-1 md:grid md:grid-cols-3 md:gap-1.5">
        {techStack.map((tech) => (
          <li key={tech.name}>
            <div className="flex items-center gap-1.5 rounded-[9px] border border-[#E5E2D9] bg-[#F5F3ED]/75 px-1.5 py-1 transition-colors duration-200 hover:border-[#8A9678]/60 hover:bg-[#ECEAE2] md:px-2 md:py-1.5">
              <TechDot group={tech.group} />
              <span className="truncate text-[10px] font-medium text-[#24251F] md:text-[clamp(10.5px,0.78vw,12px)]">
                {tech.name}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </BentoCard>
  );
}
