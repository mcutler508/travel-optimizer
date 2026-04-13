"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "next/link";
import { parseTripInput } from "@/lib/params";
import { optimize } from "@/lib/optimizer";
import { DESTINATIONS } from "@/lib/data";
import WizardShell from "@/components/WizardShell";
import SavingsHero from "@/components/SavingsHero";
import StrategyCard from "@/components/StrategyCard";
import BreakdownTable from "@/components/BreakdownTable";
import AffiliateCTA from "@/components/AffiliateCTA";
import EmailCapture from "@/components/EmailCapture";

function CalculationDetails({
  retailFlights,
  retailHotel,
  nights,
  totalTravelers,
  destinationName,
}: {
  retailFlights: number;
  retailHotel: number;
  nights: number;
  totalTravelers: number;
  destinationName: string;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 transition-colors"
      >
        <span className="font-medium text-slate-900">
          How we calculated this
        </span>
        <span
          className={`text-slate-400 transition-transform ${
            expanded ? "rotate-180" : ""
          }`}
        >
          &#9662;
        </span>
      </button>
      {expanded && (
        <div className="px-4 pb-4 text-sm text-slate-600 space-y-2">
          <p>
            <strong>Flights:</strong> Based on average economy fares to{" "}
            {destinationName} for {totalTravelers} travelers = $
            {retailFlights.toLocaleString()}
          </p>
          <p>
            <strong>Hotel:</strong> Average nightly rate for {nights} nights = $
            {retailHotel.toLocaleString()}
          </p>
          <p>
            <strong>Points value:</strong> We calculate how much each point is
            worth when redeemed through the card&apos;s travel portal. Chase points
            are typically worth ~1.8&cent; each, Amex ~1.5&cent;, and Capital One ~1.4&cent;.
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Pricing is based on estimated averages and may differ from real-time
            rates. This tool is for planning purposes.
          </p>
        </div>
      )}
    </div>
  );
}

function ResultsContent() {
  const searchParams = useSearchParams();
  const input = parseTripInput(searchParams);
  const result = optimize(input);

  const bestScenario =
    result.scenarios.find((s) => s.id === result.bestScenarioId) ??
    result.scenarios[0];

  const destination = DESTINATIONS.find((d) => d.id === input.destinationId);
  const totalTravelers = input.adults + input.kids;
  const tripSummary = `${totalTravelers} travelers to ${destination?.name ?? input.destinationId}, ${result.nights} nights`;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <p className="text-slate-500">{tripSummary}</p>
      </div>

      <SavingsHero savings={bestScenario.savings} />

      {input.noCards && bestScenario.savings > 0 && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-5 text-center">
          <p className="font-semibold text-amber-800">
            You don&apos;t have a points card yet — but look what you could save!
          </p>
          <p className="text-sm text-amber-700 mt-1">
            Opening a rewards card could save you $
            {bestScenario.savings.toLocaleString()} on this trip alone.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {result.scenarios.map((scenario) => (
          <StrategyCard key={scenario.id} scenario={scenario} />
        ))}
      </div>

      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-4">
          Cost Breakdown
        </h3>
        <BreakdownTable
          retailFlights={result.retailFlights}
          retailHotel={result.retailHotel}
          optimized={bestScenario}
        />
      </div>

      {bestScenario.centsPerPointAchieved !== null && (
        <div className="rounded-xl bg-blue-50 border border-blue-200 p-6 text-center">
          <p className="text-sm text-blue-600 font-medium mb-1">
            Points Value Achieved
          </p>
          <p className="text-3xl font-bold text-blue-700">
            {bestScenario.centsPerPointAchieved.toFixed(1)}&cent;
          </p>
          <p className="text-sm text-blue-600 mt-1">per point on this trip</p>
        </div>
      )}

      <EmailCapture tripSummary={tripSummary} />

      <AffiliateCTA
        selectedCards={
          input.noCards ? ["chase"] : input.selectedCards
        }
        openNewCard={input.openNewCard || input.noCards}
      />

      <CalculationDetails
        retailFlights={result.retailFlights}
        retailHotel={result.retailHotel}
        nights={result.nights}
        totalTravelers={totalTravelers}
        destinationName={destination?.name ?? input.destinationId}
      />

      <div className="text-center pt-4">
        <Link
          href="/"
          className="text-blue-600 font-medium hover:text-blue-800 transition-colors"
        >
          &larr; Start Over
        </Link>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <WizardShell currentStep={4}>
      <Suspense
        fallback={
          <div className="animate-pulse space-y-4">
            <div className="h-32 bg-slate-100 rounded-xl" />
            <div className="h-64 bg-slate-100 rounded-xl" />
          </div>
        }
      >
        <ResultsContent />
      </Suspense>
    </WizardShell>
  );
}
