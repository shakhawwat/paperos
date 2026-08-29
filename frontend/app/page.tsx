export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="w-full max-w-3xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-sm sm:p-12">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          Foundation phase
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">PaperOS</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--muted)]">
          AI Research Workspace
        </p>
        <p className="mt-8 max-w-2xl leading-7 text-[var(--muted)]">
          The engineering foundation is being prepared for secure, evidence-grounded research
          workflows. Research product features are not enabled yet.
        </p>
      </section>
    </main>
  );
}
