# AGENTS.md

## Project Goal

Build an interactive clickable prototype for CookTogether, a social cooking product for urban young professionals and post-college residents who already cook or host socially.

This prototype supports Exercise B of a product management assignment. It should demonstrate the end-to-end user scenario from creating a recurring cooking group to planning a collaborative meal, assigning contributions, confirming the session, and scheduling the next recurring cook.

The prototype is not intended to be production-ready. It should be polished enough for a class submission, screenshots, and a reviewer click-through.

## Product Context

CookTogether helps existing acquaintances create recurring low-cost food-centered rituals that are easier and cheaper than restaurants, bars, or takeout-heavy hangouts.

The selected hypothesis is:

If we help existing acquaintances who already cook or host create recurring low-cost food-centered rituals that feel easier and cheaper than restaurants, bars, or takeout-heavy hangouts, we believe that this segment experiences stalled relationship formation and inconsistent social routines when trying to maintain or deepen casual friendships because existing social coordination tools facilitate communication but do not create repeatable shared rituals, and alleviating that pain especially by reducing hosting friction through shared prep and cleaning would let customers convert weak social ties into recurring friendships through lightweight repeated interaction; this metric, percentage of newly formed groups that meet at least three times within 60 days, will improve.

## Prototype Format

Build this as a responsive web app deployable to Vercel.

Although the real product would likely be mobile-first, the prototype should be implemented as a web app for easy sharing and review. The design should still feel mobile-first:

- Centered phone-width layout on desktop
- Responsive behavior for mobile screens
- Large touch-friendly buttons
- Simple bottom navigation or step-based flow
- Clean visual hierarchy
- Minimal typing required

## Recommended Stack

Use a simple modern frontend stack:

- Next.js
- React
- TypeScript
- Tailwind CSS

Avoid backend/database complexity. Use local React state and static mock data only.

## Core User Scenario

The prototype should walk through this full scenario:

Charlotte, a 27-year-old young professional in Chicago, wants to turn a few casual acquaintances into a recurring dinner group. She uses CookTogether to create a biweekly Thursday dinner group, invite existing acquaintances, choose an affordable collaborative meal, distribute prep and cleanup responsibilities, confirm the session, and schedule the next gathering.

## Required Prototype Flow

Create a clickable flow with these screens:

### 1. Welcome / Home Screen

Purpose:
Introduce CookTogether and show the main call to action.

Content:
- Product name: CookTogether
- Tagline: “Turn dinner plans into a recurring ritual.”
- Short value prop: “Plan low-cost cooking nights with people you already know.”
- Primary CTA: “Create a cooking group”
- Secondary CTA: “View sample group”

Interaction:
- Primary CTA moves to group creation screen.

### 2. Create Group Screen

Purpose:
Let the user create a recurring cooking group.

Fields:
- Group name: prefilled or suggested as “Thursday Dinner Club”
- Group type: “Existing friends / acquaintances”
- Location context: “Chicago”
- Cadence selector: Weekly, Biweekly, Monthly
- Preferred day selector: Thursday
- Preferred time selector: 7:00 PM

Interaction:
- “Continue” moves to invite screen.

### 3. Invite Members Screen

Purpose:
Show that CookTogether is for existing acquaintances, not stranger matching.

Content:
- Invite list with mock people:
  - Maya Chen
  - Alex Johnson
  - Priya Shah
  - Ben Miller
- Option to copy invite link
- Small helper text: “CookTogether works best with people you already know.”

Interaction:
- User can toggle/select invitees.
- “Send invites” moves to group dashboard.

### 4. Group Dashboard Screen

Purpose:
Show the newly created recurring group and next session.

Content:
- Group name: Thursday Dinner Club
- Members with RSVP states
- Next session card: Thursday, 7:00 PM
- CTA: “Plan first cook”
- Empty-state progress: “0 of 3 sessions completed toward your first ritual milestone”

Interaction:
- CTA moves to meal selection.

### 5. Meal Selection Screen

Purpose:
Show collaborative, affordable meals optimized for group participation.

Meal cards:
- Dumpling Night
  - Cost: ~$9/person
  - Effort: Medium
  - Collaboration: High
  - Why it works: “Everyone folds and fills together.”
- Taco Bar
  - Cost: ~$7/person
  - Effort: Low
  - Collaboration: High
  - Why it works: “Easy prep stations and flexible toppings.”
- Pasta + Salad Night
  - Cost: ~$8/person
  - Effort: Low
  - Collaboration: Medium
  - Why it works: “Simple roles for prep, cooking, and cleanup.”

Interaction:
- Selecting “Taco Bar” or “Dumpling Night” moves to meal detail / contribution planning.
- Prefer Taco Bar as the default selected MVP meal because it is simple, familiar, and visually clear.

### 6. Contribution Planning Screen

Purpose:
Reduce hosting friction by distributing prep, ingredients, and cleanup.

Content:
Selected meal: Taco Bar

Sections:
- Ingredients to bring
  - Tortillas
  - Beans
  - Cheese
  - Salsa
  - Avocados
- Prep tasks
  - Chop toppings
  - Warm tortillas
  - Set table
- Cleanup tasks
  - Wash dishes
  - Clear counter
  - Take out trash

Mock assignments:
- Charlotte: host + tortillas
- Maya: toppings prep
- Alex: beans + salsa
- Priya: cleanup lead
- Ben: drinks + trash

Interaction:
- User can click “claim” on one or two unclaimed tasks.
- Button: “Confirm plan”
- Moves to confirmation screen.

### 7. Session Confirmation Screen

Purpose:
Confirm that the group has a shared plan and reduce uncertainty.

Content:
- “Your first cook is planned”
- Date/time: Thursday at 7:00 PM
- Meal: Taco Bar
- Cost estimate: ~$7/person
- Participation summary:
  - 5 attendees
  - 5 assigned roles
  - 2 cleanup tasks covered
- CTA: “View cook night checklist”

Interaction:
- CTA moves to cook night checklist.

### 8. Cook Night Checklist Screen

Purpose:
Show the day-of experience and active participation.

Content:
- Timeline:
  - 6:45 PM: Host setup
  - 7:00 PM: Everyone arrives
  - 7:10 PM: Prep toppings
  - 7:25 PM: Assemble tacos
  - 8:00 PM: Eat together
  - 8:45 PM: Shared cleanup
- Checklist with assigned tasks and completion states

Interaction:
- User can mark tasks complete.
- Button appears or remains: “Finish session”
- Moves to post-session feedback screen.

### 9. Post-Session Feedback Screen

Purpose:
Capture whether the session was enjoyable and balanced.

Content:
- “How did Taco Night go?”
- Rating buttons or simple emoji scale
- Question: “Did participation feel balanced?”
  - Yes
  - Mostly
  - No
- Question: “Would you cook with this group again?”
  - Yes
  - Maybe
  - No

Interaction:
- Submit feedback moves to ritual progress screen.

### 10. Ritual Progress / Schedule Next Screen

Purpose:
Encourage repeat behavior and show progress toward the core success metric.

Content:
- “1 of 3 sessions completed”
- “You’re on your way to making this a ritual.”
- Suggested next session:
  - Thursday, two weeks from now, 7:00 PM
- Suggested next meals:
  - Pasta Night
  - Dumpling Night
  - Pizza Night
- CTA: “Schedule next cook”

Interaction:
- CTA shows success state: “Next cook scheduled!”

## Design Requirements

Visual style:
- Warm, friendly, modern
- Food/social feel without being childish
- Use soft backgrounds, rounded cards, and clear CTAs
- Avoid clutter
- Prioritize readability

Suggested design direction:
- Background: warm off-white or light cream
- Accent color: warm orange, tomato, or green
- Cards: white with subtle shadows
- Buttons: high-contrast, rounded
- Typography: modern sans-serif

Do not overbuild. This is a prototype, not a full app.

## UX Principles to Support in the Write-Up

Design the screens so they clearly demonstrate at least two Gestalt principles and one UX law.

Make sure the UI visibly supports these:

### Gestalt Principle: Proximity
Related items should be grouped together:
- meal attributes inside meal cards
- assigned tasks grouped by ingredients, prep, and cleanup
- session details grouped in confirmation cards

### Gestalt Principle: Similarity
Repeated card structures should look consistent:
- meal cards
- member RSVP chips
- task assignment rows
- checklist items

### UX Law: Hick’s Law
Reduce decision overload:
- show only three meal recommendations
- use clear primary CTAs
- avoid too many configuration choices during group setup

Optional additional UX law:
- Fitts’s Law through large touch-friendly buttons

## Deliverable Needs

The final prototype must support the assignment write-up, which requires:

- A shareable prototype link
- 4 to 8 annotated screenshots
- A full click-through scenario from start to finish
- Explanation of Gestalt principles
- Explanation of at least one UX law

Therefore, make sure screens are visually distinct enough to screenshot and annotate.

## Suggested Screenshot Set

Design these screens especially clearly because they may be used in the write-up:

1. Welcome / Home
2. Create Group
3. Meal Selection
4. Contribution Planning
5. Session Confirmation
6. Cook Night Checklist
7. Post-Session Feedback
8. Ritual Progress / Schedule Next

## Functional Requirements

- All primary buttons should work.
- The user should be able to complete the full flow without dead ends.
- Use mock data only.
- Store state in React state.
- No authentication required.
- No real invites, payments, database, or external APIs.
- The prototype should be deployable to Vercel.

## Non-Goals

Do not build:
- Real user authentication
- Database persistence
- Real calendar integration
- Real SMS/email invites
- Full pantry tracker
- Full recipe engine
- Stranger discovery or matching
- Payment system
- Grocery delivery integration

## Quality Bar

The prototype should feel complete enough that a reviewer can understand:

1. Who the product is for
2. What problem it solves
3. How a user creates a recurring group
4. How the group chooses a meal
5. How hosting friction is reduced
6. How the product encourages repeat sessions

Prioritize clarity over feature depth.

## Final Check Before Completion

Before considering the prototype complete, verify:

- The app runs locally with no errors
- The flow is clickable from start to finish
- The design is responsive
- All screens have clear headings
- CTAs are obvious
- Mock content matches CookTogether’s assignment context
- The prototype can be deployed to Vercel
- The UI supports screenshots for Exercise B