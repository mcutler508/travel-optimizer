"use client";

import { useState } from "react";

export default function EmailCapture({ tripSummary }: { tripSummary: string }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;

    // MVP: store in localStorage. Future: send to Supabase.
    const existing = JSON.parse(
      localStorage.getItem("travelopt_leads") ?? "[]"
    );
    existing.push({
      email,
      tripSummary,
      timestamp: new Date().toISOString(),
      url: window.location.href,
    });
    localStorage.setItem("travelopt_leads", JSON.stringify(existing));
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl bg-green-50 border border-green-200 p-6 text-center">
        <p className="text-green-700 font-semibold">You&apos;re on the list!</p>
        <p className="text-green-600 text-sm mt-1">
          We&apos;ll notify you when better rates open up for this trip.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-slate-50 border border-slate-200 p-6">
      <h3 className="font-bold text-slate-900 mb-1">
        Get notified when point values change for this trip
      </h3>
      <p className="text-sm text-slate-500 mb-4">
        We&apos;ll alert you if better redemption rates open up. No spam,
        unsubscribe anytime.
      </p>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-white font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap"
        >
          Notify Me
        </button>
      </form>
    </div>
  );
}
