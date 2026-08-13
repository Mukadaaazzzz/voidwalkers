"use client";

import { useState } from "react";

export default function Gathering() {
  const [wallet, setWallet] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("Enter a valid wallet address.");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = wallet.trim();
    if (!trimmed) {
      setErrorMsg("Enter a wallet address.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/whitelist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wallet: trimmed }),
      });

      let data: { message?: string; error?: string } = {};
      try {
        data = (await res.json()) as { message?: string; error?: string };
      } catch {
        /* non-JSON response */
      }

      if (!res.ok) {
        setErrorMsg(data.error || `Could not submit (${res.status}).`);
        setStatus("error");
        return;
      }

      setStatus("ok");
      setWallet("");
    } catch {
      setErrorMsg("Network error. Is the site running?");
      setStatus("error");
    }
  };

  // Visual match for █████████░░░░░ (~9 of 14 blocks)
  const fill = Math.round((9 / 14) * 100);

  return (
    <section
      id="gathering"
      className="relative border-t border-white/5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="section-label mb-4">The Gathering</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              The community
              <br />
              <span className="text-lime">forms.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-dim sm:text-base">
              Secure whitelist access before mint begins. Drop your wallet and
              lock your place among the Walkers.
            </p>

            <div className="mt-10 rounded-2xl border border-white/8 bg-surface p-6 sm:p-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted">
                    Void Index
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-white">
                    Global Index
                  </p>
                </div>
                <p className="font-mono text-sm text-lime">{fill}%</p>
              </div>

              <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/5 ring-1 ring-white/10">
                <div
                  className="void-bar h-full rounded-full transition-all duration-700"
                  style={{ width: `${fill}%` }}
                />
              </div>
              <p className="mt-3 font-mono text-sm tracking-wider text-muted">
                █████████░░░░░
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-elevated p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-white">
              Apply for whitelist
            </h3>
            <p className="mt-2 text-sm text-dim">
              Early access for Walkers ready to enter before the public ritual.
            </p>

            <form onSubmit={onSubmit} className="mt-8 space-y-4">
              <label className="block">
                <span className="mb-2 block text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted">
                  Wallet address
                </span>
                <input
                  type="text"
                  value={wallet}
                  onChange={(e) => {
                    setWallet(e.target.value);
                    setStatus("idle");
                  }}
                  placeholder="0x…"
                  disabled={status === "loading"}
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full rounded-xl border border-white/10 bg-void px-4 py-3.5 font-mono text-sm text-white outline-none transition placeholder:text-muted/60 focus:border-lime/50 focus:ring-2 focus:ring-lime/15 disabled:opacity-60"
                />
              </label>

              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-void flex h-12 w-full items-center justify-center rounded-full bg-lime text-sm font-semibold tracking-wide text-void hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? "Submitting…" : "Apply for whitelist"}
              </button>

              {status === "ok" && (
                <p className="text-center text-sm text-lime">
                  Application accepted
                </p>
              )}
              {status === "error" && (
                <p className="text-center text-sm text-red-400">{errorMsg}</p>
              )}
            </form>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-6">
              <p className="text-xs text-muted">Follow for updates</p>
              <a
                href="https://x.com/walkersofvoid"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-white transition hover:border-lime/40 hover:text-lime"
              >
                <XIcon />
                @walkersofvoid
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function XIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}
