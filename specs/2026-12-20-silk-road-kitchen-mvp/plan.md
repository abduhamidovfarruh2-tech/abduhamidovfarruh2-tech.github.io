# Plan — Silk Road Kitchen MVP

## Goal
Build a small Expo app that demonstrates the assignment's complete guest flow: browse dishes, view details, reserve a table, pre-order dishes, receive confirmation, and review saved bookings.

## Screens
- Home tab
- Menu tab
- Dish details
- Book a table
- Pre-order
- Booking confirmation
- My Bookings tab

## Implementation
- Use Expo Router for navigation.
- Keep menu data in a TypeScript file.
- Use React state/context for the current booking flow.
- Use AsyncStorage to persist confirmed bookings on the device.
- Simulate table availability; no server is included.
- Use clear labels and large touch targets.

## Out of scope
Authentication, payments, backend services, live restaurant inventory, and push notifications.
