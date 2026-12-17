import { AboutCard } from "@/components/AboutCard";
import { ContactCard } from "@/components/ContactCard";
import { ExperienceCard } from "@/components/ExperienceCard";
import { ExploringCard } from "@/components/ExploringCard";
import { FeaturedProjectCard } from "@/components/FeaturedProjectCard";
import { FooterStatusCard } from "@/components/FooterStatusCard";
import { IdentityCard } from "@/components/IdentityCard";
import { MobileContextCard } from "@/components/MobileContextCard";
import { ProfileCard } from "@/components/ProfileCard";
import { SocialsCard } from "@/components/SocialsCard";
import { TechStackCard } from "@/components/TechStackCard";

export default function HomePage() {
  return (
    <main className="h-dvh w-screen overflow-hidden bg-[#F5F3ED] p-2.5 sm:p-3.5 lg:p-[clamp(14px,1.4vw,20px)]">
      <div className="mx-auto grid h-full w-full max-w-[1680px] grid-cols-12 grid-rows-[minmax(0,1.18fr)_minmax(0,1.25fr)_minmax(0,1.02fr)_auto_auto] gap-2 sm:gap-3 md:grid-cols-6 md:grid-rows-[repeat(10,minmax(0,1fr))] lg:grid-cols-12 lg:grid-rows-[repeat(12,minmax(0,1fr))] lg:gap-[clamp(10px,1.1vw,16px)]">
        {/* Card 1: Identity / Hero */}
        <IdentityCard className="col-span-8 row-start-1 md:col-start-1 md:col-end-5 md:row-start-1 md:row-end-5 lg:col-start-1 lg:col-end-5 lg:row-start-1 lg:row-end-7" />

        {/* Card 2: Profile Image */}
        <ProfileCard className="col-span-4 row-start-1 md:col-start-5 md:col-end-7 md:row-start-1 md:row-end-5 lg:col-start-5 lg:col-end-8 lg:row-start-1 lg:row-end-7" />

        {/* Card 5: Featured Project */}
        <FeaturedProjectCard className="col-span-12 row-start-2 md:col-start-1 md:col-end-4 md:row-start-5 md:row-end-8 lg:col-start-8 lg:col-end-13 lg:row-start-1 lg:row-end-6" />

        {/* Card 3: About Me (Desktop & Tablet) */}
        <AboutCard className="hidden md:flex md:col-start-1 md:col-end-3 md:row-start-8 md:row-end-10 lg:col-start-1 lg:col-end-5 lg:row-start-7 lg:row-end-10" />

        {/* Card 4: Tech Stack */}
        <TechStackCard className="col-span-6 row-start-3 md:col-start-4 md:col-end-7 md:row-start-5 md:row-end-8 lg:col-start-1 lg:col-end-5 lg:row-start-10 lg:row-end-13" />

        {/* Mobile-only compact About / Experience / Exploring switcher */}
        <MobileContextCard className="col-span-6 row-start-3 md:hidden" />

        {/* Card 6: Experience (Desktop & Tablet) */}
        <ExperienceCard className="hidden md:flex md:col-start-3 md:col-end-5 md:row-start-8 md:row-end-10 lg:col-start-5 lg:col-end-8 lg:row-start-7 lg:row-end-11" />

        {/* Card 7: Currently Exploring (Desktop & Tablet) */}
        <ExploringCard className="hidden md:flex md:col-start-1 md:col-end-3 md:row-start-10 md:row-end-11 lg:col-start-8 lg:col-end-10 lg:row-start-6 lg:row-end-11" />

        {/* Card 8: Social Connections */}
        <SocialsCard className="col-span-6 row-start-4 md:col-start-3 md:col-end-5 md:row-start-10 md:row-end-11 lg:col-start-5 lg:col-end-8 lg:row-start-11 lg:row-end-13" />

        {/* Card 9: Contact */}
        <ContactCard className="col-span-6 row-start-4 md:col-start-5 md:col-end-7 md:row-start-8 md:row-end-10 lg:col-start-10 lg:col-end-13 lg:row-start-6 lg:row-end-11" />

        {/* Card 10: Footer / Status */}
        <FooterStatusCard className="col-span-12 row-start-5 md:col-start-5 md:col-end-7 md:row-start-10 md:row-end-11 lg:col-start-8 lg:col-end-13 lg:row-start-11 lg:row-end-13" />
      </div>
    </main>
  );
}
