import PageIntro from "@/components/page-intro";
import { cn, fadeIn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { Metadata } from "next/types";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Alex Kates | Games";
  const description = "Some games I've always wanted to build and can now do so because of AI.";

  return {
    title,
    description,
    alternates: {
      canonical: "/games",
    },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Alex Kates",
      images: "https://alexkates.dev/opengraph-image.png",
      url: "https://alexkates.dev/games",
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
}

const games = [{ name: "Nature TD", url: "https://naturetd.vercel.app" }];

export default function Page() {
  return (
    <main>
      <PageIntro eyebrow="Games" title="Games I'm building">
        <p>Some games I&apos;ve always wanted to build and can now do so because of AI.</p>
      </PageIntro>
      <section className={cn(fadeIn, "link-list animation-delay-400")} aria-label="Games">
        <ul>
          {games.map((game) => (
            <li key={game.url}>
              <a className="link-row" href={game.url} target="_blank" rel="noopener noreferrer">
                <span className="link-row-title">{game.name}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
