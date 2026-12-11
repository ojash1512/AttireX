
export default function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="flex min-h-[65vh] flex-col items-center justify-center bg-brand-ivory px-5"
    >
      <div className="text-center">

        <h2 className="text-3xl font-extrabold tracking-[0.25em] sm:text-4xl">
          ATTIREX
        </h2>

        <div className="relative mx-auto mt-7 h-[2px] w-40 overflow-hidden bg-neutral-200">

          <div className="attirex-loading-bar absolute h-full w-2/5 bg-brand-black" />

        </div>

        <p className="mt-6 text-[9px] font-medium uppercase tracking-[0.3em] text-brand-muted sm:text-[10px]">
          Curating Your Experience
        </p>

        <span className="sr-only">
          Please wait while the page loads.
        </span>

      </div>
    </div>
  )
}
