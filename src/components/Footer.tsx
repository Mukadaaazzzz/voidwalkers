import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <a href="#intro" className="inline-flex items-center gap-2.5">
              <Image
                src="/brand/logo-mark.jpg"
                alt="Voidwalkers"
                width={36}
                height={36}
                className="h-9 w-9 rounded-sm object-cover ring-1 ring-lime/25"
              />
              <span className="font-display text-sm font-semibold tracking-[0.18em] text-white">
                VOIDWALKERS
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-dim">
              Built on Robinhood Chain.
              <br />
              3456 Walkers.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm">
            <div className="space-y-3">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted">
                Navigate
              </p>
              <ul className="space-y-2 text-dim">
                <li>
                  <a href="#collection" className="transition hover:text-lime">
                    Collection
                  </a>
                </li>
                <li>
                  <a href="#order" className="transition hover:text-lime">
                    The Order
                  </a>
                </li>
                <li>
                  <a href="#gathering" className="transition hover:text-lime">
                    Whitelist
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition hover:text-lime">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted">
                Connect
              </p>
              <ul className="space-y-2 text-dim">
                <li>
                  <a
                    href="https://x.com/walkersofvoid"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-lime"
                  >
                    X
                  </a>
                </li>
                
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/8 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">© 2026 Voidwalkers</p>
          <p className="text-xs text-muted">
            3456 Supply · Free mint · Robinhood Chain
          </p>
        </div>
      </div>
    </footer>
  );
}
