import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap page-top flex min-h-[80vh] flex-col items-start justify-center pb-24">
      <p className="eyebrow text-[11px] text-charcoal/70">Error 404</p>
      <h1 className="display mt-6 text-[64px] sm:text-8xl lg:text-9xl">
        Out of
        <br />
        form.
      </h1>
      <p className="mt-6 max-w-md text-charcoal/80">The page you’re looking for has moved, or never existed. Let’s get you back to something worth wearing.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/">Return home</ButtonLink>
        <ButtonLink href="/shop" variant="outline">
          Shop collection
        </ButtonLink>
      </div>
    </div>
  );
}
