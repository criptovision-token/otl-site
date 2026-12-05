"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-[1160px] px-5 py-24 sm:px-8">
      <p className="eyebrow">Error</p>
      <h1 className="h-page mt-4">This page could not be displayed.</h1>
      <p className="lede mt-6">The view failed while rendering. You can try again, or return to the homepage.</p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-8 bg-navy px-4 py-2.5 text-[13px] tracking-[0.04em] text-sand"
      >
        Try again
      </button>
    </div>
  );
}
