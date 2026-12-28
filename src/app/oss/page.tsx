import PageIntro from "@/components/page-intro";
import ProjectList from "@/components/project-list";
import OSSProjects from "@/data/oss-projects";
import { cn } from "@/lib/utils";
import { Metadata } from "next/types";

const title = "Alex Kates | Open source";
const description = "Small tools and extensions Alex Kates built to solve problems that kept coming up.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/oss",
  },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Alex Kates",
    images: "https://alexkates.dev/opengraph-image.png",
    url: "https://alexkates.dev/oss",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: "https://alexkates.dev/opengraph-image.png",
    creator: "@thealexkates",
    site: "@thealexkates",
  },
};

export default function Page() {
  const fadeIn = "animate-in fade-in duration-1000 fill-mode-both";

  return (
    <main className="flex flex-col gap-10">
      <PageIntro eyebrow="Open source" title="Tools I maintain">
        <p>Small tools and extensions I built to solve problems I kept running into.</p>
      </PageIntro>
      <section className={cn(fadeIn, "animation-delay-400")} aria-label="Open-source projects">
        <ProjectList projects={OSSProjects} />
      </section>
    </main>
  );
}
