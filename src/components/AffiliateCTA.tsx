import { CARDS } from "@/lib/data";
import { CardEcosystem } from "@/lib/types";

export default function AffiliateCTA({
  selectedCards,
  openNewCard,
}: {
  selectedCards: CardEcosystem[];
  openNewCard: boolean;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-bold text-slate-900">Next Steps</h3>

      {openNewCard &&
        selectedCards.map((id) => {
          const card = CARDS[id];
          return (
            <a
              key={id}
              href={card.affiliateUrl}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-300 hover:bg-blue-50 transition-colors"
            >
              <div>
                <p className="font-semibold text-slate-900">
                  Apply for {card.name}
                </p>
                <p className="text-sm text-slate-500">
                  Earn {(card.signupBonus / 1000).toFixed(0)}k bonus points
                  &middot; ${card.annualFee}/yr
                </p>
              </div>
              <span className="text-blue-600 font-semibold text-sm">
                Get Card &rarr;
              </span>
            </a>
          );
        })}

      <a
        href="#"
        className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-300 hover:bg-blue-50 transition-colors"
      >
        <div>
          <p className="font-semibold text-slate-900">Book Flights</p>
          <p className="text-sm text-slate-500">
            Search flights on Google Flights
          </p>
        </div>
        <span className="text-blue-600 font-semibold text-sm">
          Search &rarr;
        </span>
      </a>

      <a
        href="#"
        className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-300 hover:bg-blue-50 transition-colors"
      >
        <div>
          <p className="font-semibold text-slate-900">Book Hotel</p>
          <p className="text-sm text-slate-500">Compare hotel rates</p>
        </div>
        <span className="text-blue-600 font-semibold text-sm">
          Search &rarr;
        </span>
      </a>

      <p className="text-xs text-slate-400 text-center mt-2">
        Links may include affiliate partnerships. We may earn a commission at no
        extra cost to you.
      </p>
    </div>
  );
}
