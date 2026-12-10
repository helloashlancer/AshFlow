"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap page-top flex min-h-[70vh] flex-col items-start justify-center pb-24">
      <p className="eyebrow text-[11px] text-charcoal/70">Something went wrong</p>
      <h1 className="display mt-6 text-6xl">A dropped stitch.</h1>
      <p className="mt-4 max-w-md text-charcoal/80">An unexpected error occurred. Please try again.</p>
      <button className="btn btn-dark mt-8" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
