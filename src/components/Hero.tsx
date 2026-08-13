import Image from "next/image";

const stats = [
  { label: "Supply", value: "3,456" },
  { label: "Chain", value: "Robinhood" },
  { label: "Mint", value: "Free" },
  { label: "1/1s", value: "Including" },
];

export default function Hero() {
  return (
    <section
      id="intro"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden pt-20 pb-16 sm:pt-24"
    >
      <div className="hero-glow pointer-events-none absolute inset-0" />

      <div className="pointer-events-none absolute -right-20 top-24 hidden opacity-[0.07] lg:block">
        <Image
          src="/brand/logo-mark.jpg"
          alt=""
          width={420}
          height={420}
          className="rotate-12"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p className="fade-up section-label mb-6 flex items-center gap-3">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime pulse-lime" />
          3456 Identities · Robinhood Chain
        </p>

        <h1 className="fade-up fade-up-delay-1 font-display text-[clamp(2.75rem,10vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.03em] text-white">
          VOID
          <span className="text-lime">WALKERS</span>
        </h1>

        <div className="fade-up fade-up-delay-2 mt-8 max-w-xl space-y-3">
          <p className="text-lg font-medium tracking-wide text-white sm:text-xl">
            No Leaders. No Followers.
            <br />
            <span className="text-lime">Only Walkers.</span>
          </p>
          <p className="text-base leading-relaxed text-dim sm:text-lg">
            A generative collection built for Robinhood Chain.
          </p>
        </div>

        <div className="fade-up fade-up-delay-3 mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#void"
            className="btn-void inline-flex h-12 items-center justify-center rounded-full bg-lime px-8 text-sm font-semibold tracking-wide text-void shadow-[0_0_40px_-8px_rgba(200,255,0,0.55)] hover:bg-white"
          >
            Enter the Void
          </a>
          <a
            href="#gathering"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-8 text-sm font-medium tracking-wide text-white transition hover:border-lime/50 hover:text-lime"
          >
            Apply for whitelist
          </a>
        </div>

        <div className="fade-up fade-up-delay-4 mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/5 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-void/80 px-5 py-5 backdrop-blur-sm sm:px-6 sm:py-6"
            >
              <p className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-lg text-sm leading-relaxed text-muted">
          Every Walker is an identity—not a promise of conquest. Mint for the
          face, the world, and the void behind it.
        </p>

        <a
          href="#void"
          className="mt-10 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-dim transition hover:text-lime"
        >
          Scroll
          <span className="inline-block animate-bounce text-lime">↓</span>
        </a>
      </div>
    </section>
  );
}
