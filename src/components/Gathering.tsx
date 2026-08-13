"use client";

import { useMemo, useState } from "react";
import {
  hasWhitelistTweet,
  WHITELIST_TWEET_URL,
  WHITELIST_X_ACCOUNT,
  WHITELIST_X_HANDLE,
} from "@/lib/site-config";

type Step = 1 | 2 | 3;

export default function Gathering() {
  const [step, setStep] = useState<Step>(1);
  const [wallet, setWallet] = useState("");
  const [followed, setFollowed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [commented, setCommented] = useState(false);
  const [reposted, setReposted] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  const tweetDone = liked && commented && reposted;

  const stepLabel = useMemo(() => {
    if (step === 1) return "Step 1 of 3";
    if (step === 2) return "Step 2 of 3";
    return "Step 3 of 3";
  }, [step]);

  const clearError = () => {
    setStatus("idle");
    setErrorMsg("");
  };

  const goToStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = wallet.trim();
    if (!trimmed) {
      setErrorMsg("Enter a wallet address.");
      setStatus("error");
      return;
    }
    if (trimmed.length < 10) {
      setErrorMsg("Enter a full wallet address.");
      setStatus("error");
      return;
    }
    clearError();
    setStep(2);
  };

  const goToStep3 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!followed) {
      setErrorMsg(`Follow ${WHITELIST_X_HANDLE}, then confirm below.`);
      setStatus("error");
      return;
    }
    clearError();
    setStep(3);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = wallet.trim();

    if (!followed) {
      setErrorMsg(`Follow ${WHITELIST_X_HANDLE} first.`);
      setStatus("error");
      return;
    }

    if (!tweetDone) {
      setErrorMsg("Like, comment, and repost the tweet, then check all boxes.");
      setStatus("error");
      return;
    }

    if (!hasWhitelistTweet) {
      setErrorMsg("Engagement tweet is not live yet. Check back soon.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/whitelist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wallet: trimmed,
          followed,
          liked,
          commented,
          reposted,
        }),
      });

      let data: { message?: string; error?: string } = {};
      try {
        data = (await res.json()) as { message?: string; error?: string };
      } catch {
        /* non-JSON */
      }

      if (!res.ok) {
        setErrorMsg(data.error || `Could not submit (${res.status}).`);
        setStatus("error");
        return;
      }

      setStatus("ok");
      setWallet("");
      setFollowed(false);
      setLiked(false);
      setCommented(false);
      setReposted(false);
      setStep(1);
    } catch {
      setErrorMsg("Network error. Is the site running?");
      setStatus("error");
    }
  };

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
              Three steps to join the whitelist.
            </p>

            <ol className="mt-8 space-y-3">
              {[
                { n: "01", t: "Drop wallet", d: "Paste your address." },
                {
                  n: "02",
                  t: "Follow the account",
                  d: WHITELIST_X_HANDLE,
                },
                {
                  n: "03",
                  t: "Engage the tweet",
                  d: "Like · Comment · Repost",
                },
              ].map((item) => (
                <li
                  key={item.n}
                  className="flex gap-4 rounded-xl border border-white/8 bg-surface px-4 py-3"
                >
                  <span className="font-mono text-xs text-lime">{item.n}</span>
                  <div>
                    <p className="text-sm font-medium text-white">{item.t}</p>
                    <p className="text-xs text-dim">{item.d}</p>
                  </div>
                </li>
              ))}
            </ol>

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
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-xl font-semibold text-white">
                Apply for whitelist
              </h3>
              <span className="rounded-full border border-lime/30 bg-lime/10 px-3 py-1 font-mono text-[0.65rem] tracking-wider text-lime">
                {stepLabel}
              </span>
            </div>
            <p className="mt-2 text-sm text-dim">
              Application accepted only after all three steps.
            </p>

            <div className="mt-6 flex gap-2">
              {([1, 2, 3] as const).map((n) => (
                <div
                  key={n}
                  className={`h-1 flex-1 rounded-full ${step >= n ? "bg-lime" : "bg-white/10"}`}
                />
              ))}
            </div>

            {/* STEP 1 — Wallet */}
            {step === 1 && (
              <form onSubmit={goToStep2} className="mt-8 space-y-4">
                <p className="text-sm font-medium text-white">
                  Step 1 — Drop wallet
                </p>
                <label className="block">
                  <span className="mb-2 block text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted">
                    Wallet address
                  </span>
                  <input
                    type="text"
                    value={wallet}
                    onChange={(e) => {
                      setWallet(e.target.value);
                      clearError();
                    }}
                    placeholder="0x…"
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full rounded-xl border border-white/10 bg-void px-4 py-3.5 font-mono text-sm text-white outline-none transition placeholder:text-muted/60 focus:border-lime/50 focus:ring-2 focus:ring-lime/15"
                  />
                </label>

                <button
                  type="submit"
                  className="btn-void flex h-12 w-full items-center justify-center rounded-full bg-lime text-sm font-semibold tracking-wide text-void hover:bg-white"
                >
                  Continue →
                </button>

                {status === "error" && (
                  <p className="text-center text-sm text-red-400">{errorMsg}</p>
                )}
                {status === "ok" && (
                  <p className="text-center text-sm text-lime">
                    Application accepted
                  </p>
                )}
              </form>
            )}

            {/* STEP 2 — Follow */}
            {step === 2 && (
              <form onSubmit={goToStep3} className="mt-8 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">
                      Step 2 — Follow the account
                    </p>
                    <p className="mt-1 text-xs text-dim">
                      Wallet:{" "}
                      <span className="font-mono text-white/80">
                        {wallet.slice(0, 6)}…{wallet.slice(-4)}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      clearError();
                    }}
                    className="text-xs text-dim underline-offset-2 hover:text-lime hover:underline"
                  >
                    Edit wallet
                  </button>
                </div>

                <a
                  href={WHITELIST_X_ACCOUNT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-void flex h-12 w-full items-center justify-center gap-2 rounded-full border border-lime/40 bg-lime/10 text-sm font-semibold text-lime transition hover:bg-lime hover:text-void"
                >
                  <XIcon />
                  Follow {WHITELIST_X_HANDLE}
                </a>

                <div className="rounded-xl border border-white/8 bg-void/40 p-4">
                  <EngageCheck
                    checked={followed}
                    onChange={(v) => {
                      setFollowed(v);
                      clearError();
                    }}
                    label={`I followed ${WHITELIST_X_HANDLE}`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={!followed}
                  className="btn-void flex h-12 w-full items-center justify-center rounded-full bg-lime text-sm font-semibold tracking-wide text-void hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Continue to tweet →
                </button>

                {status === "error" && (
                  <p className="text-center text-sm text-red-400">{errorMsg}</p>
                )}
              </form>
            )}

            {/* STEP 3 — Tweet engagement */}
            {step === 3 && (
              <form onSubmit={onSubmit} className="mt-8 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">
                      Step 3 — Engage the tweet
                    </p>
                    <p className="mt-1 text-xs text-dim">
                      Like · Comment · Repost
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(2);
                      clearError();
                    }}
                    className="text-xs text-dim underline-offset-2 hover:text-lime hover:underline"
                  >
                    Back
                  </button>
                </div>

                {hasWhitelistTweet ? (
                  <a
                    href={WHITELIST_TWEET_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-void flex h-12 w-full items-center justify-center gap-2 rounded-full border border-lime/40 bg-lime/10 text-sm font-semibold text-lime transition hover:bg-lime hover:text-void"
                  >
                    <XIcon />
                    Open the tweet on X
                  </a>
                ) : (
                  <div className="rounded-xl border border-dashed border-white/15 bg-void/60 px-4 py-4 text-center text-sm text-dim">
                    Engagement tweet link will go live soon.
                  </div>
                )}

                <div className="space-y-3 rounded-xl border border-white/8 bg-void/40 p-4">
                  <p className="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted">
                    Confirm you completed
                  </p>
                  <EngageCheck
                    checked={liked}
                    onChange={(v) => {
                      setLiked(v);
                      clearError();
                    }}
                    label="Liked the tweet"
                    disabled={!hasWhitelistTweet}
                  />
                  <EngageCheck
                    checked={commented}
                    onChange={(v) => {
                      setCommented(v);
                      clearError();
                    }}
                    label="Commented on the tweet"
                    disabled={!hasWhitelistTweet}
                  />
                  <EngageCheck
                    checked={reposted}
                    onChange={(v) => {
                      setReposted(v);
                      clearError();
                    }}
                    label="Reposted the tweet"
                    disabled={!hasWhitelistTweet}
                  />
                </div>

                <button
                  type="submit"
                  disabled={
                    status === "loading" || !tweetDone || !hasWhitelistTweet
                  }
                  className="btn-void flex h-12 w-full items-center justify-center rounded-full bg-lime text-sm font-semibold tracking-wide text-void hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {status === "loading"
                    ? "Submitting…"
                    : "Apply for whitelist"}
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
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-6">
              <p className="text-xs text-muted">Follow for updates</p>
              <a
                href={WHITELIST_X_ACCOUNT}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-white transition hover:border-lime/40 hover:text-lime"
              >
                <XIcon />
                {WHITELIST_X_HANDLE}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EngageCheck({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 transition ${
        checked
          ? "border-lime/40 bg-lime/10"
          : "border-white/10 bg-transparent hover:border-white/20"
      } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-[var(--void-lime,#c8ff00)]"
      />
      <span className="text-sm text-white">{label}</span>
    </label>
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
