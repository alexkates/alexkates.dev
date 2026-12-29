import Hero from "@/components/hero";
import ProjectList from "@/components/project-list";
import SectionHeading from "@/components/section-heading";
import TopBlogPostsList from "@/components/top-blog-posts-list";
import { featuredProjects } from "@/data/projects";
import { cn, fadeIn } from "@/lib/utils";

export default function Page() {
  return (
    <main className="flex flex-col gap-14">
      <Hero />

      <section className={cn(fadeIn, "animation-delay-75 flex flex-col gap-4")}>
        <SectionHeading>Work</SectionHeading>
        <ProjectList projects={featuredProjects} />
      </section>

      <section className={cn(fadeIn, "animation-delay-150 flex flex-col gap-4")}>
        <SectionHeading>Writing</SectionHeading>
        <TopBlogPostsList />
      </section>
    </main>
  );
}
