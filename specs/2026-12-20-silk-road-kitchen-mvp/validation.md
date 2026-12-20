# Validation — Silk Road Kitchen MVP

## Automated check
- Run `npx tsc --noEmit` and confirm there are no TypeScript errors.

## Manual checks
1. Open Home and navigate to Menu.
2. Open a dish and confirm its name, description, price, and preparation time are visible.
3. Start a table booking and select a date, time, and 4 guests.
4. Try an unavailable time and confirm the app suggests another time.
5. Choose an available time and continue to the pre-order.
6. Add 1 Plov and 2 Salads; confirm quantities and total are correct.
7. Try to submit a pre-order less than 2 hours before the booking; confirm that the app blocks it and explains why.
8. Complete a booking at least 2 hours ahead and confirm the confirmation number appears.
9. Open My Bookings and confirm the saved booking shows its date, time, guest count, dishes, quantities, and total.
10. Restart the app and confirm the booking is still present.

## Known limitation
Table availability is simulated, and the kitchen order is displayed in the app rather than transmitted to a real kitchen system. This is acceptable for a classroom prototype but not for a live restaurant.
