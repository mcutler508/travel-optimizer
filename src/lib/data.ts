import { CardEcosystem, CardInfo, Destination } from "./types";

export const DESTINATIONS: Destination[] = [
  {
    id: "bahamas",
    name: "Nassau, Bahamas",
    code: "NAS",
    flightCostPP: 640,
    hotelPerNight: 480,
    defaultNights: 10,
  },
  {
    id: "orlando",
    name: "Orlando, FL",
    code: "MCO",
    flightCostPP: 320,
    hotelPerNight: 280,
    defaultNights: 5,
  },
  {
    id: "cancun",
    name: "Cancun, Mexico",
    code: "CUN",
    flightCostPP: 520,
    hotelPerNight: 350,
    defaultNights: 7,
  },
  {
    id: "honolulu",
    name: "Honolulu, HI",
    code: "HNL",
    flightCostPP: 780,
    hotelPerNight: 420,
    defaultNights: 7,
  },
];

export const CARDS: Record<CardEcosystem, CardInfo> = {
  chase: {
    id: "chase",
    name: "Chase Ultimate Rewards",
    shortName: "Chase",
    cardExamples: "Sapphire Preferred, Sapphire Reserve, Freedom, Freedom Unlimited",
    centsPerPoint: 1.8,
    signupBonus: 80000,
    annualFee: 95,
    affiliateUrl: "#",
  },
  amex: {
    id: "amex",
    name: "Amex Membership Rewards",
    shortName: "Amex",
    cardExamples: "Gold Card, Platinum Card, Blue Business Plus",
    centsPerPoint: 1.5,
    signupBonus: 100000,
    annualFee: 250,
    affiliateUrl: "#",
  },
  capital_one: {
    id: "capital_one",
    name: "Capital One Miles",
    shortName: "Capital One",
    cardExamples: "Venture, Venture X, Spark Miles",
    centsPerPoint: 1.4,
    signupBonus: 75000,
    annualFee: 95,
    affiliateUrl: "#",
  },
};

export const AIRPORTS = [
  { code: "PHL", name: "Philadelphia (PHL)" },
  { code: "TTN", name: "Trenton-Mercer (TTN)" },
  { code: "EWR", name: "Newark (EWR)" },
  { code: "JFK", name: "New York JFK (JFK)" },
];
