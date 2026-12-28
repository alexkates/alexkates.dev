"use client";

import PageIntro from "@/components/page-intro";
import { Button } from "@/components/ui/button";

function Error({ reset }: { reset: () => void }) {
  return (
    <main>
      <PageIntro eyebrow="Error" title="Something went wrong.">
        <p>Try the page again. If it keeps failing, come back in a few minutes.</p>
      </PageIntro>
      <Button variant="outline" className="mt-4 bg-background shadow-none" onClick={reset}>
        Try Again
      </Button>
    </main>
  );
}

export default Error;
