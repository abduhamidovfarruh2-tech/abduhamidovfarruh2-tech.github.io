# Silk Road Kitchen — classroom mobile app

A simple first-year-course prototype for a Tashkent restaurant. Guests can browse a sample menu, view dish details, choose a reservation time, pre-order dishes, see a confirmation, and review saved bookings.

## Requirements
- Node.js LTS
- npm
- Expo Go on an Android phone or iPhone (optional if you use the web version)

## Run the app
Open Terminal in this folder and run:

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `w` to open the web version.

To check TypeScript:

```bash
npx tsc --noEmit
```

## Main demonstration flow
1. Open **Menu** and select a dish.
2. Add it to the pre-order.
3. Open **Book a table** from Home; use a date at least two hours in the future, choose a time and 4 guests, then check availability.
4. Continue to the pre-order, adjust quantities, and confirm.
5. Open **My Bookings** to see the saved booking, dish names, quantities and total.

The sample date is initially set to the next Friday at `19:00`. The `18:00` time is intentionally unavailable to demonstrate the alternative-time message.

## Important classroom-prototype limitations
- Menu items and table availability are sample data.
- Bookings are stored locally on the current device using AsyncStorage.
- The app does not connect to a live restaurant booking system or send an order to a real kitchen.
- The app checks that a pre-order is made at least 2 hours before the booking.
- Menu photos load from image URLs, so an internet connection is needed to display them.

## Project structure
- `app/` — Expo Router screens
- `src/` — sample menu, booking state, shared components and colours
- `specs/` — mission, technology choices, roadmap and feature requirements
- `docs/wireframes/` — screen and user-flow design images
- `docs/uml/` — class and sequence diagrams

## Submission note
Review the app on your own device, take screenshots of the running app, and submit your GitHub repository link and screenshots on eClass as required by the assignment.
