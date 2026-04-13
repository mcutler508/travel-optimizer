export type CardEcosystem = "chase" | "amex" | "capital_one";

export interface Destination {
  id: string;
  name: string;
  code: string;
  flightCostPP: number;
  hotelPerNight: number;
  defaultNights: number;
}

export interface CardInfo {
  id: CardEcosystem;
  name: string;
  shortName: string;
  cardExamples: string;
  centsPerPoint: number;
  signupBonus: number;
  annualFee: number;
  affiliateUrl: string;
}

export interface TripInput {
  departureAirport: string;
  destinationId: string;
  adults: number;
  kids: number;
  flexibleDates: boolean;
  departureDate: string | null;
  returnDate: string | null;
  travelMonth: string | null;
  selectedCards: CardEcosystem[];
  balances: Partial<Record<CardEcosystem, number>>;
  openNewCard: boolean;
  noCards: boolean;
}

export interface Scenario {
  id: "all_cash" | "points_optimized" | "aggressive";
  label: string;
  badge: string;
  description: string;
  flightCost: number;
  hotelCost: number;
  totalCost: number;
  savings: number;
  pointsUsed: Partial<Record<CardEcosystem, number>>;
  strategies: string[];
  centsPerPointAchieved: number | null;
}

export interface OptimizationResult {
  retailTotal: number;
  retailFlights: number;
  retailHotel: number;
  nights: number;
  scenarios: Scenario[];
  bestScenarioId: string;
}
