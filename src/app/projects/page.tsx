import PageIntro from "@/components/page-intro";
import ProjectList from "@/components/project-list";
import Projects from "@/data/projects";
import { cn, fadeIn } from "@/lib/utils";
import { Metadata } from "next/types";

export const metadata: Metadata = {
  alternates: {
    canonical: "/projects",
  },
};

export default function Page() {
  return (
    <main className="flex flex-col gap-10">
      <PageIntro title="Projects">
        <p>A few products I&apos;ve worked on.</p>
      </PageIntro>
      <section className={cn(fadeIn, "animation-delay-75")} aria-label="Projects">
        <ProjectList projects={Projects} />
      </section>
    </main>
  );
}
