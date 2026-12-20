# Roadmap

The phases below are small slices of the first version. Each phase should be checked before moving to the next one.

## Phase 1 — Home screen
- [x] Expo Router tabs for Home, Menu and My Bookings
- [x] Home screen with restaurant name, introduction, opening-hours placeholder, and Book a Table / View Menu buttons

## Phase 2 — Menu
- [x] Sample menu data following the `MenuItem` model
- [x] Menu grouped by category with photo, name and price in UZS
- [x] Dish details screen with description and preparation time

## Phase 3 — Book a table
- [x] Choose date, time and guest count
- [x] Check simulated table availability
- [x] Suggest another time when the selected slot is unavailable
- [x] Create a booking with a confirmation number

## Phase 4 — Pre-order
- [x] Add menu items and quantities to the pre-order
- [x] Calculate and display the total in UZS
- [x] Show each dish and quantity for kitchen staff
- [x] Require the pre-order at least 2 hours before the booking

## Phase 5 — My Bookings
- [x] Save bookings locally with AsyncStorage
- [x] Display booking details, status, and pre-ordered items
- [x] Provide a simple booking confirmation screen

## Validation
- [ ] Install dependencies with `npm install`
- [ ] Run `npx tsc --noEmit`
- [ ] Run `npx expo start` and test the main flow on Expo Go or web
- [ ] Check that a booking remains after closing and reopening the app
- [ ] Check the 2-hour pre-order deadline warning

Later (not planned for this course version): online payment, reviews, loyalty points, live table inventory, and real kitchen notifications.
