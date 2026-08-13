"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const links = [
  { href: "#void", label: "Enter" },
  { href: "#collection", label: "Collection" },
  { href: "#order", label: "The Order" },
  { href: "#gathering", label: "Gathering" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/5 bg-void/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.25rem] sm:px-8">
        <a href="#intro" className="flex items-center gap-2.5 group">
          <Image
            src="/brand/logo-mark.jpg"
            alt="Voidwalkers mark"
            width={32}
            height={32}
            className="h-8 w-8 rounded-sm object-cover ring-1 ring-lime/30 transition group-hover:ring-lime"
            priority
          />
          <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.18em] text-white sm:text-[0.95rem]">
            VOIDWALKERS
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.8rem] font-medium tracking-wide text-dim transition hover:text-lime"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#gathering"
            className="btn-void rounded-full bg-lime px-4 py-2 text-[0.8rem] font-semibold tracking-wide text-void transition hover:bg-white"
          >
            Apply for whitelist
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-4 flex-col gap-1.5">
            <span
              className={`h-px w-full bg-current transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-full bg-current transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-px w-full bg-current transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-void/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col items-center justify-center gap-8 px-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-[family-name:var(--font-display)] text-2xl font-medium tracking-wide text-white transition hover:text-lime"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#gathering"
            onClick={() => setOpen(false)}
            className="btn-void mt-4 rounded-full bg-lime px-8 py-3 text-sm font-semibold tracking-wide text-void"
          >
            Apply for whitelist
          </a>
          <a
            href="https://x.com/walkersofvoid"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-dim transition hover:text-lime"
          >
            @walkersofvoid
          </a>
        </div>
      </div>
    </header>
  );
}
