"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { VerifiedSeal, BoothMeta, MarkerCaption } from "./polaroid";

type Mode = "email" | "phone";

type Result = {
  referralCode: string;
  position: number;
  total: number;
  referredBy: string | null;
};

export function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<Mode>("email");
  const [value, setValue] = useState("");
  const [ref, setRef] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState(false);

  // pull referral code from URL (?ref=FADE-XXXX)
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("ref");
    if (p) setRef(p.toUpperCase());
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const payload: { email?: string; phone?: string; ref?: string } = { ref: ref ?? undefined };
      if (mode === "email") payload.email = value.trim().toLowerCase();
      else payload.phone = value.trim();
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setResult(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  const shareLink =
    typeof window !== "undefined" && result
      ? `${window.location.origin}/?ref=${result.referralCode}`
      : "";

  function copy() {
    if (!shareLink) return;
    navigator.clipboard?.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  if (result) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm mx-auto"
      >
        <div className="polaroid p-3 pb-10 relative -rotate-1">
          <div className="aspect-square w-full bg-paper flex flex-col items-center justify-center text-center px-6">
            <VerifiedSeal className="w-12 h-12 mb-3" />
            <p className="mono text-[10px] tracking-[0.2em] uppercase text-slate">Verified (pending)</p>
            <p className="display text-5xl mt-1">#{result.position}</p>
            <p className="text-sm text-slate mt-1">in line for Fade</p>
          </div>
          <div className="absolute bottom-3 left-0 right-0 text-center">
            <MarkerCaption>your code: {result.referralCode}</MarkerCaption>
          </div>
        </div>

        <p className="text-center mt-5 text-sm">
          Refer a friend to move up. You&apos;re <b>#{result.position}</b> of {result.total}.
        </p>

        <div className="mt-3 flex items-center gap-2 max-w-sm mx-auto">
          <input
            readOnly
            value={shareLink}
            className="flex-1 bg-polaroid border border-ink/15 rounded-md px-3 py-2 text-xs mono truncate"
          />
          <button
            onClick={copy}
            className="shrink-0 bg-ink text-paper px-4 py-2 rounded-md text-sm font-medium hover:bg-ink/90 transition"
          >
            {copied ? "Copied" : "Copy link"}
          </button>
        </div>
        <div className="mt-3 flex items-center justify-center gap-4 text-sm">
          <ShareLink href={`https://twitter.com/intent/tweet?text=I%27m%20%23${result.position}%20in%20line%20for%20Fade%20%E2%80%94%20the%20dating%20app%20with%20no%20bots&url=${encodeURIComponent(shareLink)}`} label="Post" />
          <ShareLink href={`https://www.tiktok.com/upload?url=${encodeURIComponent(shareLink)}`} label="TikTok" />
          <ShareLink href={`sms:?&body=Done%20matching%20with%20bots%3F%20${encodeURIComponent(shareLink)}`} label="Text" />
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-sm mx-auto">
      <div className="flex items-center gap-1 mb-3 justify-center">
        {(["email", "phone"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => { setMode(m); setValue(""); setError(null); }}
            className={`px-3 py-1 text-xs mono uppercase tracking-widest rounded-full border transition ${
              mode === m
                ? "bg-ink text-paper border-ink"
                : "bg-transparent text-ink border-ink/20 hover:border-ink/40"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type={mode === "email" ? "email" : "tel"}
          inputMode={mode === "email" ? "email" : "tel"}
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={mode === "email" ? "you@example.com" : "+1 555 000 1234"}
          className="flex-1 bg-polaroid border-2 border-ink/15 rounded-md px-4 py-3 text-base focus:outline-none focus:border-ink"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-verified-red text-white font-semibold px-5 py-3 rounded-md text-base hover:brightness-95 active:scale-[0.99] transition disabled:opacity-60"
        >
          {loading ? "Saving…" : compact ? "Save my spot" : "Save my spot"}
        </button>
      </div>

      {/* honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {ref && (
        <p className="mono text-[10px] tracking-widest uppercase text-slate text-center mt-3">
          Referred by {ref}
        </p>
      )}
      {error && <p className="text-verified-red text-sm text-center mt-3">{error}</p>}
      <p className="mono text-[10px] tracking-widest uppercase text-slate text-center mt-3">
        Free in beta · one field · skip the line with referrals
      </p>
    </form>
  );
}

function ShareLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mono text-xs uppercase tracking-widest underline underline-offset-4 hover:text-verified-red"
    >
      {label}
    </a>
  );
}
