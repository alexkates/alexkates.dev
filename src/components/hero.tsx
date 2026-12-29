import PageIntro from "@/components/page-intro";
import Link from "next/link";

export default function Hero() {
  return (
    <PageIntro title="Hi, I’m Alex.">
      <p>
        I&apos;m a product engineer in Philadelphia and a founding engineer at{" "}
        <Link href="https://croissant.com?utm_source=alexkates.dev" target="_blank" className="link text-foreground">
          Croissant
        </Link>
        . I build across web, mobile, and browser extensions.
      </p>
    </PageIntro>
  );
}
