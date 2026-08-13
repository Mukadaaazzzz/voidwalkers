"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What is Voidwalkers?",
    a: "A 3456-piece generative NFT collection built on Robinhood Chain.",
  },
  {
    q: "Mint Price?",
    a: "Free.",
  },
  {
    q: "Why Robinhood Chain?",
    a: "Built where the next wave of on-chain communities begins.",
  },
  {
    q: "Utility?",
    a: "Your NFT is your identity inside the Void. Holders gain access to community rituals, future releases, exclusive experiences, and evolving project features.",
  },
  {
    q: "Supply?",
    a: "3456 NFTs. And some unique handcrafted 1/1s.",
  },
  {
    q: "Secondary?",
    a: "Trade anywhere Robinhood Chain NFTs are supported.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative border-t border-white/5 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mb-12 text-center sm:mb-16">
          <p className="section-label mb-4">FAQ</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Straight answers.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-dim">
            The essentials—supply, mint, chain, and what it means to hold a
            Walker.
          </p>
        </div>

        <div className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-surface">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6 sm:py-6"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-medium text-white sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 text-sm text-lime transition ${
                      isOpen ? "rotate-45 border-lime/40 bg-lime/10" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div className={`faq-answer ${isOpen ? "open" : ""}`}>
                  <div>
                    <p className="px-5 pb-5 text-sm leading-relaxed text-dim sm:px-6 sm:pb-6 sm:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
