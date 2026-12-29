import PageIntro from "@/components/page-intro";
import SocialList from "@/components/social-list";
import profile from "@/data/profile";
import { Metadata } from "next/types";

export const metadata: Metadata = {
  title: "Alex Kates | Contact",
  description: "How to reach Alex Kates: email, social profiles, and what to expect when you get in touch.",
  alternates: {
    canonical: "/contact",
  },
};

export default function Page() {
  return (
    <main>
      <PageIntro title="Get in touch">
        <div className="flex flex-col gap-6">
          <p>Email is the fastest way to reach me. I read everything and usually reply within a few days.</p>
          <a href={`mailto:${profile.email}`} className="link w-fit text-foreground">
            {profile.email}
          </a>
          <SocialList />
        </div>
      </PageIntro>
    </main>
  );
}
