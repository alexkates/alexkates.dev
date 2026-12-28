import Bio from "@/components/bio";
import PhotoStackCarousel from "@/components/photo-stack-carousel";
import SocialList from "@/components/social-list";
import profile from "@/data/profile";
import { cn, fadeIn } from "@/lib/utils";
import Image from "next/image";
import { Metadata } from "next/types";

export const metadata: Metadata = {
  alternates: {
    canonical: "/about",
  },
};

export default function Page() {
  return (
    <main className="flex flex-col gap-14">
      <section className={cn(fadeIn, "grid items-start gap-8 pt-4 sm:grid-cols-[180px_1fr] sm:pt-8")}>
        <div className="relative aspect-square w-32 overflow-hidden rounded-3xl border bg-muted sm:w-full">
          <Image src="/headshot.png" alt="Alex Kates" fill priority sizes="180px" className="object-cover" />
        </div>

        <div className="flex flex-col gap-5">
          <h1 className="text-balance text-3xl font-semibold tracking-tight">{profile.headline}</h1>
          <Bio />
          <SocialList />
        </div>
      </section>

      <section className={cn(fadeIn, "animation-delay-75")} aria-label="Photos">
        <PhotoStackCarousel />
      </section>
    </main>
  );
}
