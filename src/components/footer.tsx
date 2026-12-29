import profile from "@/data/profile";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 flex items-center justify-between border-t py-8 text-xs text-muted-foreground">
      <a href={`mailto:${profile.email}`} className="link">
        Email
      </a>
      <nav aria-label="Footer" className="flex gap-5">
        <Link href="/contact" className="link">
          Contact
        </Link>
        <Link href="/privacy" className="link">
          Privacy
        </Link>
        <Link href="https://github.com/alexkates/alexkates.dev" target="_blank" rel="noopener noreferrer" className="link">
          Source
        </Link>
      </nav>
    </footer>
  );
}
