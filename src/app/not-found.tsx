import PageIntro from "@/components/page-intro";
import { cn, fadeIn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const recoveryLinks = [
  { href: "/", label: "Home", description: "Start with Alex's profile and selected work." },
  { href: "/llms.txt", label: "Agent guide", description: "Find the best pages and Markdown endpoints." },
  { href: "/sitemap.xml", label: "Sitemap", description: "See every public page." },
  { href: "/blog", label: "Blog", description: "Browse notes on software and products." },
] as const;

export default function NotFound() {
  return (
    <main>
      <PageIntro eyebrow="404" title="Page not found.">
        <p>This URL does not point to a page on alexkates.dev. Use one of these links to find the information you need.</p>
      </PageIntro>
      <nav aria-label="Recovery links" className={cn(fadeIn, "link-list animation-delay-200")}>
        <ul>
          {recoveryLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="link-row">
                <span>
                  <span className="link-row-title">{link.label}</span>
                  <span className="link-row-description">{link.description}</span>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
