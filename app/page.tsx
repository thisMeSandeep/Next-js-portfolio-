export default function Home() {
  return (
    <main className="flex flex-1 items-center bg-canvas">
      <div className="container-content py-section">
        <p className="eyebrow">00 · Foundation</p>
        <h1 className="mt-6 max-w-3xl text-heading md:text-heading-lg text-ink">
          Design tokens and type are in place. Sections come next.
        </h1>
        <p className="mt-6 max-w-xl text-body text-ink-muted">
          Geist Sans for copy, Geist Mono for labels, warm neutral surfaces, and
          a single accent — all driven by tokens in{" "}
          <span className="font-mono text-mono-sm text-ink-secondary">
            globals.css
          </span>
          .
        </p>
      </div>
    </main>
  );
}
