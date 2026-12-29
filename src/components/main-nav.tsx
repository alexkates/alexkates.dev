"use client";

import Link from "next/link";

import Glide from "@/components/glide";
import { cn } from "@/lib/utils";
import { SortTypes } from "@/types/sort-types";
import { usePathname } from "next/navigation";

export const navLinks = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: `/blog?${new URLSearchParams({
      sort: SortTypes.Date,
    }).toString()}`,
    label: "Blog",
  },
  {
    href: "/projects",
    label: "Projects",
  },
  {
    href: "/oss",
    label: "OSS",
  },
  {
    href: "/games",
    label: "Games",
  },
  {
    href: "/about",
    label: "About",
  },
  {
    href: "/resume",
    label: "Resume",
  },
] as const;

export function isActivePath(pathname: string, href: string) {
  const path = href.split("?")[0];
  return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
}

export default function MainNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden md:block">
      <Glide>
        <ul className="flex items-center gap-1">
          {navLinks.map((nav) => {
            const isActive = isActivePath(pathname, nav.href);

            return (
              <li key={nav.href} className="flex">
                <Link
                  href={nav.href}
                  data-glide
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive && "bg-muted text-foreground group-data-[ready]/glide:bg-transparent",
                  )}
                >
                  {nav.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </Glide>
    </nav>
  );
}
