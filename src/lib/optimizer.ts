import { CARDS, DESTINATIONS } from "./data";
import {
  CardEcosystem,
  OptimizationResult,
  Scenario,
  TripInput,
} from "./types";

function calculateNights(input: TripInput, defaultNights: number): number {
  if (!input.flexibleDates && input.departureDate && input.returnDate) {
    const depart = new Date(input.departureDate);
    const ret = new Date(input.returnDate);
    const diff = Math.round(
      (ret.getTime() - depart.getTime()) / (1000 * 60 * 60 * 24)
    );
    return diff > 0 ? diff : defaultNights;
  }
  return defaultNights;
}

export function optimize(input: TripInput): OptimizationResult {
  const destination = DESTINATIONS.find((d) => d.id === input.destinationId);
  if (!destination) {
    throw new Error(`Unknown destination: ${input.destinationId}`);
  }

  const totalTravelers = input.adults + input.kids;
  const nights = calculateNights(input, destination.defaultNights);
  const retailFlights = destination.flightCostPP * totalTravelers;
  const retailHotel = destination.hotelPerNight * nights;
  const retailTotal = retailFlights + retailHotel;

  // Scenario 1: All Cash
  const allCash: Scenario = {
    id: "all_cash",
    label: "All Cash",
    badge: "Baseline",
    description: "What you'd pay booking normally",
    flightCost: retailFlights,
    hotelCost: retailHotel,
    totalCost: retailTotal,
    savings: 0,
    pointsUsed: {},
    strategies: ["Pay retail price for flights", "Pay retail price for hotel"],
    centsPerPointAchieved: null,
  };

  // For no-cards users, show what they COULD save with Chase (best value card)
  if (input.noCards || input.selectedCards.length === 0) {
    const hypothetical = buildPointsScenario(
      {
        ...input,
        selectedCards: ["chase"],
        balances: { chase: CARDS.chase.signupBonus },
        openNewCard: true,
      },
      retailFlights,
      retailHotel,
      retailTotal,
      true
    );
    hypothetical.id = "aggressive";
    hypothetical.label = "With a New Card";
    hypothetical.badge = "Potential Savings";
    hypothetical.description =
      "What you could save by opening a rewards card";

    const pointsOptPlaceholder: Scenario = {
      id: "points_optimized",
      label: "Use Existing Points",
      badge: "N/A",
      description: "You don't have any points cards yet",
      flightCost: retailFlights,
      hotelCost: retailHotel,
      totalCost: retailTotal,
      savings: 0,
      pointsUsed: {},
      strategies: ["Get a rewards card to start earning points on purchases"],
      centsPerPointAchieved: null,
    };

    return {
      retailTotal,
      retailFlights,
      retailHotel,
      nights,
      scenarios: [allCash, pointsOptPlaceholder, hypothetical],
      bestScenarioId: "aggressive",
    };
  }

  // Scenario 2: Points Optimized
  const pointsOptimized = buildPointsScenario(
    input,
    retailFlights,
    retailHotel,
    retailTotal,
    false
  );

  // Scenario 3: Aggressive (with new card bonuses)
  const aggressive = buildPointsScenario(
    input,
    retailFlights,
    retailHotel,
    retailTotal,
    true
  );

  const scenarios = [allCash, pointsOptimized, aggressive];
  const bestScenarioId =
    scenarios.reduce((best, s) => (s.savings > best.savings ? s : best))?.id ??
    "all_cash";

  return {
    retailTotal,
    retailFlights,
    retailHotel,
    nights,
    scenarios,
    bestScenarioId,
  };
}

function buildPointsScenario(
  input: TripInput,
  retailFlights: number,
  retailHotel: number,
  retailTotal: number,
  includeSignupBonus: boolean
): Scenario {
  const id = includeSignupBonus ? "aggressive" : "points_optimized";
  const label = includeSignupBonus ? "New Card Strategy" : "Points Optimized";
  const badge = includeSignupBonus ? "Maximum Savings" : "Recommended";
  const description = includeSignupBonus
    ? "If you open a new rewards card for the sign-up bonus"
    : "Using points you already have";

  // Sort selected cards by cents-per-point (best first), prioritize Chase
  const sortedCards = [...input.selectedCards].sort((a, b) => {
    if (a === "chase") return -1;
    if (b === "chase") return 1;
    return CARDS[b].centsPerPoint - CARDS[a].centsPerPoint;
  });

  // Build effective balances (add signup bonuses if aggressive)
  const effectiveBalances: Partial<Record<CardEcosystem, number>> = {};
  const strategies: string[] = [];
  let totalAnnualFees = 0;

  for (const cardId of sortedCards) {
    const card = CARDS[cardId];
    const baseBalance = input.balances[cardId] ?? 0;

    if (includeSignupBonus && input.openNewCard) {
      effectiveBalances[cardId] = baseBalance + card.signupBonus;
      strategies.push(
        `Open ${card.shortName} card for ${(card.signupBonus / 1000).toFixed(0)}k bonus points`
      );
      totalAnnualFees += card.annualFee;
    } else {
      effectiveBalances[cardId] = baseBalance;
    }
  }

  // Apply points to flights first (best value)
  let remainingFlightCost = retailFlights;
  let totalPointsUsed = 0;
  const pointsUsed: Partial<Record<CardEcosystem, number>> = {};

  for (const cardId of sortedCards) {
    if (remainingFlightCost <= 0) break;

    const card = CARDS[cardId];
    const balance = effectiveBalances[cardId] ?? 0;
    const pointValue = card.centsPerPoint / 100;
    const pointsNeeded = Math.ceil(remainingFlightCost / pointValue);
    const pointsToUse = Math.min(balance, pointsNeeded);
    const dollarsOffset = pointsToUse * pointValue;

    if (pointsToUse > 0) {
      pointsUsed[cardId] = pointsToUse;
      totalPointsUsed += pointsToUse;
      remainingFlightCost -= dollarsOffset;

      if (dollarsOffset >= retailFlights * 0.99) {
        strategies.push(`Use ${card.shortName} points to cover all flights`);
      } else {
        strategies.push(
          `Use ${(pointsToUse / 1000).toFixed(0)}k ${card.shortName} points for $${Math.round(dollarsOffset)} in flights`
        );
      }
    }
  }

  // Apply remaining points to hotel if surplus exists
  let remainingHotelCost = retailHotel;
  for (const cardId of sortedCards) {
    if (remainingHotelCost <= 0) break;

    const card = CARDS[cardId];
    const balance =
      (effectiveBalances[cardId] ?? 0) - (pointsUsed[cardId] ?? 0);
    if (balance <= 0) continue;

    const pointValue = card.centsPerPoint / 100;
    const pointsNeeded = Math.ceil(remainingHotelCost / pointValue);
    const pointsToUse = Math.min(balance, pointsNeeded);
    const dollarsOffset = pointsToUse * pointValue;

    if (pointsToUse > 0) {
      pointsUsed[cardId] = (pointsUsed[cardId] ?? 0) + pointsToUse;
      totalPointsUsed += pointsToUse;
      remainingHotelCost -= dollarsOffset;

      strategies.push(
        `Use ${(pointsToUse / 1000).toFixed(0)}k ${card.shortName} points for $${Math.round(dollarsOffset)} in hotel`
      );
    }
  }

  const flightCost = Math.max(0, Math.round(remainingFlightCost));
  const hotelCost = Math.max(0, Math.round(remainingHotelCost));
  const totalCost = flightCost + hotelCost + totalAnnualFees;
  const savings = retailTotal - totalCost;

  if (remainingFlightCost > 0 && remainingFlightCost < retailFlights) {
    strategies.push(`Pay $${flightCost} remaining on flights`);
  }
  if (hotelCost === retailHotel) {
    strategies.push("Pay cash for hotel");
  }

  const centsPerPointAchieved =
    totalPointsUsed > 0
      ? ((savings + totalAnnualFees) / totalPointsUsed) * 100
      : null;

  return {
    id,
    label,
    badge,
    description,
    flightCost,
    hotelCost,
    totalCost,
    savings,
    pointsUsed,
    strategies,
    centsPerPointAchieved,
  };
}
