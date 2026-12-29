"use client";

import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { PointerEvent, ReactNode, useCallback, useEffect, useRef } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * One highlight that slides between the `data-glide` elements inside it. It rests on the
 * `aria-current="page"` element if there is one, and fades out otherwise.
 */
export default function Glide({ children, className }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  const moveTo = useCallback((target: HTMLElement | null, instant = false) => {
    const box = container.current;
    const pill = highlight.current;
    if (!box || !pill) return;

    if (!target) {
      pill.style.opacity = "0";
      return;
    }

    const from = box.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    // Appear in place instead of sliding in from wherever the highlight last was.
    const jump = instant || pill.style.opacity !== "1";

    if (jump) pill.style.transitionProperty = "opacity";
    pill.style.transform = `translate(${to.left - from.left}px, ${to.top - from.top}px)`;
    pill.style.width = `${to.width}px`;
    pill.style.height = `${to.height}px`;
    if (jump) {
      pill.getBoundingClientRect();
      pill.style.transitionProperty = "";
    }
    pill.style.opacity = "1";
  }, []);

  const rest = useCallback(
    (instant = false) => moveTo(container.current?.querySelector<HTMLElement>('[aria-current="page"]') ?? null, instant),
    [moveTo],
  );

  useEffect(() => {
    rest();
  }, [pathname, rest]);

  useEffect(() => {
    const box = container.current;
    if (!box) return;

    box.dataset.ready = "";
    const observer = new ResizeObserver(() => rest(true));
    observer.observe(box);
    return () => observer.disconnect();
  }, [rest]);

  function handlePointerOver(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    const target = (event.target as HTMLElement).closest<HTMLElement>("[data-glide]");
    if (target) moveTo(target);
  }

  return (
    <div ref={container} onPointerOver={handlePointerOver} onPointerLeave={() => rest()} className={cn("group/glide relative isolate", className)}>
      <span
        ref={highlight}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 rounded-full bg-muted opacity-0 transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
        style={{ borderRadius: "var(--glide-radius, 9999px)" }}
      />
      {children}
    </div>
  );
}
