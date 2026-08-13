import Image from "next/image";

export default function JoinVoid() {
  return (
    <section
      id="join"
      className="relative overflow-hidden border-t border-white/5 py-28 sm:py-36"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]">
        <Image
          src="/brand/logo-banner.jpg"
          alt=""
          width={900}
          height={280}
          className="max-w-none object-contain"
          aria-hidden
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,255,0,0.08)_0%,transparent_60%)]" />

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="section-label mb-6">Join the Void</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Not everyone belongs.
          <br />
          <span className="text-lime">But everyone can enter.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-dim">
          No leaders. No followers. Only Walkers—and a free mint when The
          Rituals begin.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#gathering"
            className="btn-void inline-flex h-12 min-w-50 items-center justify-center rounded-full bg-lime px-10 py-3.5 text-sm font-semibold tracking-wide text-void shadow-[0_0_50px_-10px_rgba(200,255,0,0.55)] hover:bg-white"
          >
            Apply for whitelist
          </a>
          <a
            href="https://x.com/walkersofvoid"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 min-w-50 items-center justify-center gap-2.5 rounded-full border border-white/15 px-10 py-3.5 text-sm font-medium text-white transition hover:border-lime/50 hover:text-lime"
          >
            <XIcon />
            @walkersofvoid
          </a>
        </div>
      </div>
    </section>
  );
}

function XIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}
