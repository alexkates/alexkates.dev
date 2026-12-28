import PageIntro from "@/components/page-intro";
import ProjectList from "@/components/project-list";
import Projects from "@/data/projects";
import { cn, fadeIn } from "@/lib/utils";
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
