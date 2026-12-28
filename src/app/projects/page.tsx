import PageIntro from "@/components/page-intro";
import ProjectList from "@/components/project-list";
import Projects from "@/data/projects";
import { cn } from "@/lib/utils";
import { Metadata } from "next/types";

const title = "Alex Kates | Projects";
const description = "Products Alex Kates has worked on, including the Croissant iOS app and Chrome extension.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Alex Kates",
    images: "https://alexkates.dev/opengraph-image.png",
    url: "https://alexkates.dev/projects",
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
      <PageIntro eyebrow="Selected work" title="Projects">
        <p>I like building products from zero to one. Here are a few I&apos;ve worked on recently.</p>
      </PageIntro>
      <section className={cn(fadeIn, "animation-delay-400")} aria-label="Projects">
        <ProjectList projects={Projects} />
      </section>
    </main>
  );
}
