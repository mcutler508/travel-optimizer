"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AIRPORTS, DESTINATIONS } from "@/lib/data";
import Toggle from "@/components/ui/Toggle";
import NumberStepper from "@/components/ui/NumberStepper";

function getDefaultMonth(): string {
  const d = new Date();
  d.setMonth(d.getMonth() + 3);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function getDefaultDepartDate(): string {
  const d = new Date();
  d.setMonth(d.getMonth() + 3);
  return d.toISOString().split("T")[0];
}

function getDefaultReturnDate(): string {
  const d = new Date();
  d.setMonth(d.getMonth() + 3);
  d.setDate(d.getDate() + 7);
  return d.toISOString().split("T")[0];
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function generateMonthOptions() {
  const options: { value: string; label: string }[] = [];
  const now = new Date();
  for (let i = 1; i <= 12; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
    options.push({ value, label });
  }
  return options;
}

export default function TripForm() {
  const router = useRouter();
  const [from, setFrom] = useState("PHL");
  const [to, setTo] = useState("bahamas");
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(3);
  const [flex, setFlex] = useState(true);
  const [travelMonth, setTravelMonth] = useState(getDefaultMonth());
  const [departDate, setDepartDate] = useState(getDefaultDepartDate());
  const [returnDate, setReturnDate] = useState(getDefaultReturnDate());

  const monthOptions = generateMonthOptions();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      from,
      to,
      adults: adults.toString(),
      kids: kids.toString(),
      flex: flex ? "1" : "0",
    });

    if (flex) {
      params.set("month", travelMonth);
    } else {
      params.set("depart", departDate);
      params.set("return", returnDate);
    }

    router.push(`/how-it-works?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Where are you headed?
        </h2>
        <p className="text-slate-500 mt-1">
          Tell us about your trip and we&apos;ll find the best way to pay.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Departure Airport
        </label>
        <select
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
        >
          {AIRPORTS.map((a) => (
            <option key={a.code} value={a.code}>
              {a.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Destination
        </label>
        <select
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
        >
          {DESTINATIONS.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-3">
        <Toggle enabled={flex} onToggle={setFlex} label="Flexible dates" />

        {flex ? (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              What month are you thinking?
            </label>
            <select
              value={travelMonth}
              onChange={(e) => setTravelMonth(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
            >
              {monthOptions.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Departure
              </label>
              <input
                type="date"
                value={departDate}
                onChange={(e) => setDepartDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Return
              </label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={departDate}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
              />
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <NumberStepper
          value={adults}
          onChange={setAdults}
          min={1}
          max={6}
          label="Adults"
        />
        <NumberStepper
          value={kids}
          onChange={setKids}
          min={0}
          max={6}
          label="Kids"
        />
      </div>

      <p className="text-sm text-slate-500">{adults + kids} travelers total</p>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 py-3 px-6 text-white font-semibold text-lg hover:bg-blue-700 transition-colors"
      >
        Next
      </button>
    </form>
  );
}
