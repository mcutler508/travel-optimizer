"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CARDS } from "@/lib/data";
import { CardEcosystem } from "@/lib/types";
import Toggle from "@/components/ui/Toggle";
import CardSelect from "@/components/ui/CardSelect";

const CARD_IDS: CardEcosystem[] = ["chase", "amex", "capital_one"];
const QUICK_AMOUNTS = [50000, 100000, 200000];

export default function PointsForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedCards, setSelectedCards] = useState<Set<CardEcosystem>>(
    new Set()
  );
  const [balances, setBalances] = useState<Record<CardEcosystem, number>>({
    chase: 100000,
    amex: 50000,
    capital_one: 50000,
  });
  const [openNewCard, setOpenNewCard] = useState(false);

  function toggleCard(id: CardEcosystem) {
    setSelectedCards((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function setBalance(id: CardEcosystem, value: number) {
    setBalances((prev) => ({ ...prev, [id]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    params.set("cards", Array.from(selectedCards).join(","));
    for (const card of selectedCards) {
      params.set(card, balances[card].toString());
    }
    params.set("newcard", openNewCard ? "1" : "0");
    router.push(`/results?${params.toString()}`);
  }

  function skipToResults() {
    const params = new URLSearchParams(searchParams.toString());
    params.set("cards", "none");
    params.set("newcard", "1");
    router.push(`/results?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          What points do you have?
        </h2>
        <p className="text-slate-500 mt-1">
          Select the rewards programs you use. Not sure about your balance?
          Check your card issuer&apos;s app or latest statement.
        </p>
      </div>

      <div className="space-y-4">
        {CARD_IDS.map((id) => {
          const card = CARDS[id];
          const isSelected = selectedCards.has(id);

          return (
            <CardSelect
              key={id}
              selected={isSelected}
              onToggle={() => toggleCard(id)}
              title={card.name}
              subtitle={card.cardExamples}
            >
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-700">
                  Your balance:{" "}
                  <span className="text-blue-600 font-semibold">
                    {balances[id].toLocaleString()} points
                  </span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={300000}
                  step={10000}
                  value={balances[id]}
                  onChange={(e) => setBalance(id, parseInt(e.target.value))}
                  className="w-full accent-blue-600"
                />
                <div className="flex gap-2">
                  {QUICK_AMOUNTS.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setBalance(id, amt)}
                      className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
                        balances[id] === amt
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {amt / 1000}k
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-400">
                  ~{card.centsPerPoint}&cent; per point value through{" "}
                  {card.shortName} travel portal
                </p>
              </div>
            </CardSelect>
          );
        })}
      </div>

      <div
        className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 cursor-pointer"
        onClick={() => setOpenNewCard(!openNewCard)}
      >
        <div>
          <p className="font-semibold text-slate-900">
            Open a new card for bonus?
          </p>
          <p className="text-sm text-slate-500">
            We&apos;ll include sign-up bonus scenarios (75k&ndash;100k points)
          </p>
        </div>
        <Toggle enabled={openNewCard} onToggle={setOpenNewCard} />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 py-3 px-6 text-white font-semibold text-lg hover:bg-blue-700 transition-colors"
      >
        Optimize My Trip
      </button>

      <button
        type="button"
        onClick={skipToResults}
        className="w-full rounded-lg border-2 border-slate-200 py-3 px-6 text-slate-600 font-medium hover:border-slate-300 hover:bg-slate-50 transition-colors"
      >
        I don&apos;t have any points cards
      </button>
    </form>
  );
}
