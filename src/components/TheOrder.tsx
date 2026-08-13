const phases = [
  {
    step: "01",
    title: "Genesis",
    body: "3456 Walkers appear.",
  },
  {
    step: "02",
    title: "The Gathering",
    body: "The community forms.",
  },
  {
    step: "03",
    title: "The Rituals",
    body: "Mint begins.",
  },
  {
    step: "04",
    title: "The Awakening",
    body: "Hidden features unlock.",
  },
];

export default function TheOrder() {
  return (
    <section id="order" className="relative border-t border-white/5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 max-w-xl sm:mb-20">
          <p className="section-label mb-4">The Order</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            Not a roadmap.
            <br />
            <span className="text-lime">A sequence.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-dim sm:text-base">
            Four phases. No empty calendar filler—just what happens next, in
            order.
          </p>
        </div>

        <div className="hidden lg:grid lg:grid-cols-4 lg:gap-6">
          {phases.map((phase, i) => (
            <div key={phase.step} className="relative">
              {i < phases.length - 1 && (
                <div className="absolute left-[calc(50%+2rem)] -right-6 top-8 h-px bg-linear-to-r from-lime/50 to-lime/10" />
              )}
              <div className="rounded-2xl border border-white/8 bg-surface p-6 transition hover:border-lime/30">
                <span className="font-mono text-xs tracking-[0.2em] text-lime">
                  {phase.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  {phase.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dim">
                  {phase.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="relative space-y-0 lg:hidden">
          <div className="order-line absolute bottom-4 left-[1.15rem] top-4 w-px" />
          {phases.map((phase, i) => (
            <div key={phase.step} className="relative flex gap-5 pb-10 last:pb-0">
              <div className="relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-lime/40 bg-void font-mono text-[0.65rem] text-lime">
                {phase.step}
              </div>
              <div className="flex-1 rounded-2xl border border-white/8 bg-surface p-5">
                <h3 className="font-display text-lg font-semibold text-white">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-dim">
                  {phase.body}
                </p>
                {i < phases.length - 1 && (
                  <p className="mt-3 text-xs tracking-widest text-muted">↓</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
