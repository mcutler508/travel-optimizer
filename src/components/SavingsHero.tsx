"use client";

import { useEffect, useState } from "react";

export default function SavingsHero({ savings }: { savings: number }) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    if (savings <= 0) return;
    const duration = 1200;
    const start = performance.now();

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.round(eased * savings));
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [savings]);

  return (
    <div className="text-center py-8">
      <p className="text-slate-600 text-lg mb-2">You can save</p>
      <p className="text-5xl sm:text-6xl font-extrabold text-green-600">
        ${displayed.toLocaleString()}
      </p>
      <p className="text-slate-600 text-lg mt-2">on this trip</p>
    </div>
  );
}
