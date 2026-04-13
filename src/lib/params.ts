import { CardEcosystem, TripInput } from "./types";

const VALID_CARDS: CardEcosystem[] = ["chase", "amex", "capital_one"];

export function parseTripInput(params: URLSearchParams): TripInput {
  const cardsParam = params.get("cards") ?? "";
  const noCards = cardsParam === "none";

  const selectedCards = noCards
    ? []
    : cardsParam
        .split(",")
        .filter((c): c is CardEcosystem =>
          VALID_CARDS.includes(c as CardEcosystem)
        );

  const balances: Partial<Record<CardEcosystem, number>> = {};
  for (const card of selectedCards) {
    const val = params.get(card);
    if (val) balances[card] = parseInt(val, 10) || 0;
  }

  return {
    departureAirport: params.get("from") ?? "PHL",
    destinationId: params.get("to") ?? "bahamas",
    adults: parseInt(params.get("adults") ?? "2", 10),
    kids: parseInt(params.get("kids") ?? "3", 10),
    flexibleDates: params.get("flex") === "1",
    departureDate: params.get("depart"),
    returnDate: params.get("return"),
    travelMonth: params.get("month"),
    selectedCards,
    balances,
    openNewCard: params.get("newcard") === "1",
    noCards,
  };
}

export function buildQueryString(
  existing: URLSearchParams,
  newParams: Record<string, string>
): string {
  const merged = new URLSearchParams(existing);
  for (const [key, value] of Object.entries(newParams)) {
    merged.set(key, value);
  }
  return merged.toString();
}
