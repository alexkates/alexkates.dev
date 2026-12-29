import profile from "@/data/profile";
import Link from "next/link";

const links = [
  { label: "GitHub", href: profile.links.github },
  { label: "X", href: profile.links.twitter },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Stack Overflow", href: profile.links.stackoverflow },
] as const;

export default function SocialList() {
  return (
    <ul aria-label="Social links" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} target="_blank" rel="noopener noreferrer" className="link">
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
