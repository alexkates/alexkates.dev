import PageIntro from "@/components/page-intro";
import ProjectList from "@/components/project-list";
import OSSProjects from "@/data/oss-projects";
import { cn, fadeIn } from "@/lib/utils";
import { Metadata } from "next/types";

export const metadata: Metadata = {
  alternates: {
    canonical: "/oss",
  },
};

export default function Page() {
  return (
    <main className="flex flex-col gap-10">
      <PageIntro title="Open source">
        <p>Small tools I built to solve problems I kept running into.</p>
      </PageIntro>
      <section className={cn(fadeIn, "animation-delay-75")} aria-label="Open-source projects">
        <ProjectList projects={OSSProjects} />
      </section>
    </main>
  );
}
