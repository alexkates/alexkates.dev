"use client";

import { Button } from "@/components/ui/button";
import { cn, fadeIn } from "@/lib/utils";

function Error({ reset }: { reset: () => void }) {
  return (
    <section className={cn(fadeIn, "flex flex-col items-start gap-4 pt-4 sm:pt-8")}>
      <h1 className="text-balance text-3xl font-semibold tracking-tight">Something went wrong.</h1>
      <p className="text-pretty text-muted-foreground">Try the page again. If it keeps failing, come back in a few minutes.</p>
      <Button onClick={reset}>Try again</Button>
    </section>
  );
}

export default Error;
