# Travel Points Optimizer — MVP Demo Package

---

# 1. Product Vision

## One-liner

A web app that tells families the smartest way to pay for travel using points + cash.

## Demo Goal

Create a **clickable, believable prototype** that:

* Shows clear savings ($ and %)
* Feels actionable
* Demonstrates monetization potential

NOT required:

* Real-time pricing accuracy
* Full integrations

---

# 2. Core Demo Flow (User Journey)

## Step 1 — Landing Page

Headline:
"Save $2,000+ on your next family trip using points the right way"

CTA:
👉 "Plan My Trip"

---

## Step 2 — Trip Input

Fields:

* Departure airport (PHL, TTN default suggestions)
* Destination (Bahamas prefilled option)
* Dates (flexible toggle)
* Travelers:

  * Adults
  * Kids

CTA:
👉 "Next"

---

## Step 3 — Points Profile

Options (checkbox UI):

* Chase points
* Amex points
* Capital One miles

Input:

* Estimated balances (slider or quick select: 50k / 100k / 200k)

Toggle:

* "Open new card for bonus?"

CTA:
👉 "Optimize My Trip"

---

## Step 4 — Results (THE MONEY SCREEN)

### Section A — Headline Result

"You can save $2,340 on this trip"

### Section B — 3 Strategy Cards

#### Option 1 (Best Overall)

* Use Chase points for flights
* Pay cash for hotel
* Savings: $2,340

#### Option 2

* Use all cash
* Savings: baseline

#### Option 3

* Open 2 cards + points strategy
* Savings: $3,800

---

### Section C — Breakdown Table

| Category | Retail | Optimized |
| -------- | ------ | --------- |
| Flights  | $3,200 | $0        |
| Hotel    | $4,800 | $4,800    |
| Total    | $8,000 | $5,660    |

---

### Section D — Points Value

"Your points are worth 1.8¢ each on this trip"

---

### Section E — CTA

* "View Booking Options"
* "Get This Card"

---

# 3. Wireframe (Low-Fidelity Layout)

## Landing Page

[ Logo ]
[ Headline ]
[ Subtext ]
[ CTA Button ]

---

## Input Page

---

Trip Details
[ Airport Dropdown ]
[ Destination Input ]
[ Date Picker ]
[ Travelers Selector ]

## [ Next Button ]

---

## Points Page

---

Your Points
[ ] Chase
[ ] Amex
[ ] Capital One

Balances:
[ Slider or Input Fields ]

[ Toggle: Open new card? ]

## [ Optimize Button ]

---

## Results Page

---

[ BIG SAVINGS NUMBER ]

[ Strategy Cards (3 columns) ]

[ Cost Table ]

[ Points Value ]

## [ CTA Buttons ]

---

# 4. MVP Feature Scope (STRICT)

## Must Have

* Input flow (3 steps)
* Static pricing assumptions
* Rule-based optimizer
* Results UI

## Nice to Have

* Editable pricing
* Save/share results

## Do NOT build yet

* Live flight APIs
* Authentication
* Payment system

---

# 5. Optimization Logic (Core Engine)

## Inputs

* Trip cost estimate (static or user input)
* Points balances
* Card ecosystems

## Rules (V1)

### Rule 1

If Chase points >= flight cost:
→ Recommend points for flights

### Rule 2

If mixed ecosystems:
→ Prioritize Chase for flexibility

### Rule 3

If "open card" = true:
→ Add 75k–100k bonus points
→ Recalculate savings

### Rule 4

Always output 3 scenarios:

* All cash
* Points optimized
* Aggressive (new cards)

---

# 6. Tech Stack (Lean Build)

Frontend:

* Next.js
* Tailwind CSS

Backend (optional for MVP):

* None (can be frontend logic)

Data:

* Hardcoded trip scenarios (Bahamas, Orlando, etc.)

---

# 7. Demo Data (Use This)

Trip:

* Philly → Bahamas
* Family of 5

Pricing:

* Flights: $3,200
* Hotel: $4,800

Points assumptions:

* Chase: 100k = $1,800 value

---

# 8. Monetization Hooks (IMPORTANT FOR DEMO)

Include visible:

* "Apply for this card" buttons
* "Book this trip" links

This signals:
👉 Revenue potential to investors

---

# 9. Pitch Narrative (How You Sell It)

Problem:
"Families overspend $1,000–$4,000 per trip due to poor payment strategy"

Solution:
"We optimize how you pay, not just what you book"

Market:

* Millions of family trips annually

Monetization:

* Credit cards (primary)
* Travel affiliates (secondary)

---

# 10. Build Plan (Execution)

## Day 1–2

* Wireframes → Figma

## Day 3–5

* Frontend build

## Day 6–7

* Logic engine + polish

## Day 8

* Demo recording + pitch deck

---

# 11. What Success Looks Like

You show this to 10 people and they say:
"I would actually use this before booking a trip"

That’s your validation.

---

# 12. Next Step After MVP

* Add real pricing APIs
* Add accounts
* Add alerts
* Scale SEO ("best way to use points for Bahamas")

---

This is intentionally lean. The goal is to prove demand, not build a perfect product.
