"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { DESTINATIONS } from "@/lib/data";
import { parseTripInput } from "@/lib/params";

export default function HowItWorks() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const input = parseTripInput(searchParams);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const destination = DESTINATIONS.find((d) => d.id === input.destinationId);
  const totalTravelers = input.adults + input.kids;

  // Calculate trip cost for preview
  let nights = destination?.defaultNights ?? 7;
  if (!input.flexibleDates && input.departureDate && input.returnDate) {
    const d = new Date(input.departureDate);
    const r = new Date(input.returnDate);
    const diff = Math.round(
      (r.getTime() - d.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (diff > 0) nights = diff;
  }

  const flightCost = (destination?.flightCostPP ?? 640) * totalTravelers;
  const hotelCost = (destination?.hotelPerNight ?? 480) * nights;
  const totalCost = flightCost + hotelCost;

  // Approximate savings for the visual cards
  const pointsSavings = Math.round(totalCost * 0.25);
  const aggressiveSavings = Math.round(totalCost * 0.4);

  function goToProfile() {
    router.push(`/profile?${searchParams.toString()}`);
  }

  function goToResultsNoCards() {
    const params = new URLSearchParams(searchParams.toString());
    params.set("cards", "none");
    params.set("newcard", "1");
    router.push(`/results?${params.toString()}`);
  }

  const faqs = [
    {
      q: "What are travel points?",
      a: "Travel points are rewards you earn from using certain credit cards. Every time you swipe your card for groceries, gas, or online shopping, you earn points. These points can be used like cash to pay for flights and hotels — often at a much better rate than their face value.",
    },
    {
      q: "How can points pay for my trip?",
      a: "Credit card companies let you redeem your accumulated points through their travel portals or by transferring them to airline and hotel partners. For example, 100,000 Chase points can be worth $1,800 or more toward flights. That's money you've already earned just by using your card.",
    },
    {
      q: "Why do most people leave money on the table?",
      a: "23% of rewards cardholders didn't redeem any rewards last year. The systems are confusing — transfer partners, award charts, redemption portals — and most people don't have time to figure it all out. That's where we come in. We do the math so you don't have to.",
    },
    {
      q: "Do I need to be a points expert?",
      a: "Not at all. You just need to know which cards you have and roughly how many points you've accumulated. We handle the rest — calculating the best strategy, comparing options, and showing you exactly what to do.",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Section 1: Trip Cost Preview */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 sm:p-8 text-white">
        <p className="text-slate-300 text-sm font-medium mb-1">
          Your trip estimate
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">
          {totalTravelers} travelers to {destination?.name ?? "your destination"}
        </h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white/10 rounded-lg p-3">
            <p className="text-slate-300 text-xs">Flights</p>
            <p className="text-xl font-bold">${flightCost.toLocaleString()}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <p className="text-slate-300 text-xs">
              Hotel ({nights} nights)
            </p>
            <p className="text-xl font-bold">${hotelCost.toLocaleString()}</p>
          </div>
        </div>
        <div className="border-t border-white/20 pt-4">
          <div className="flex justify-between items-baseline">
            <span className="text-slate-300">Estimated total</span>
            <span className="text-3xl font-extrabold">
              ${totalCost.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Section 2: Visual Comparison Cards */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-1">
          But you might not have to pay full price
        </h3>
        <p className="text-slate-500 text-sm mb-4">
          If you have credit card rewards points, here&apos;s what&apos;s possible:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* All Cash */}
          <div className="rounded-xl border-2 border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">
              Without points
            </p>
            <p className="text-2xl font-bold text-slate-900">
              ${totalCost.toLocaleString()}
            </p>
            <p className="text-sm text-slate-500 mt-1">Pay full retail price</p>
          </div>

          {/* Points Optimized */}
          <div className="rounded-xl border-2 border-blue-500 bg-blue-50 p-5 ring-2 ring-blue-500/20">
            <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">
              With your points
            </p>
            <p className="text-2xl font-bold text-blue-700">
              as low as ${(totalCost - pointsSavings).toLocaleString()}
            </p>
            <p className="text-sm text-blue-600 mt-1">
              Save ~${pointsSavings.toLocaleString()} using existing points
            </p>
          </div>

          {/* Aggressive */}
          <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-5">
            <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-2">
              Smart card strategy
            </p>
            <p className="text-2xl font-bold text-amber-700">
              as low as ${(totalCost - aggressiveSavings).toLocaleString()}
            </p>
            <p className="text-sm text-amber-600 mt-1">
              Save ~${aggressiveSavings.toLocaleString()} with sign-up bonuses
            </p>
          </div>
        </div>
      </div>

      {/* Section 3: FAQ Accordion */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-4">
          New to travel points? Here&apos;s what you need to know
        </h3>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-medium text-slate-900">{faq.q}</span>
                <span
                  className={`text-slate-400 transition-transform ${
                    expandedFaq === i ? "rotate-180" : ""
                  }`}
                >
                  &#9662;
                </span>
              </button>
              {expandedFaq === i && (
                <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTAs */}
      <div className="space-y-3">
        <button
          onClick={goToProfile}
          className="w-full rounded-lg bg-blue-600 py-3 px-6 text-white font-semibold text-lg hover:bg-blue-700 transition-colors"
        >
          Let&apos;s see what points you have
        </button>
        <button
          onClick={goToResultsNoCards}
          className="w-full rounded-lg border-2 border-slate-200 py-3 px-6 text-slate-600 font-medium hover:border-slate-300 hover:bg-slate-50 transition-colors"
        >
          I don&apos;t have any points cards
        </button>
      </div>
    </div>
  );
}
