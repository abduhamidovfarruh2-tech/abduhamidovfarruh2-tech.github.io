# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Adds clear types to the app's data and catches common mistakes. |
| Framework | React Native with **Expo** | One codebase can run on Android and iPhone. |
| Navigation | Expo Router (file-based tabs and screens) | Keeps each screen in a separate, easy-to-find file. |
| Data | Local TypeScript sample data | Keeps the first version simple; no server is needed. |
| Saving bookings | AsyncStorage on the phone | Bookings remain available after the app is closed and reopened on the same device. |
| Styling | React Native `StyleSheet` | Simple built-in styling, with large buttons, readable text, and high contrast. |

## Data model
The data model follows the class diagram in `docs/uml/class-diagram.png`.

- **Customer**: `name`, `phone`
- **Booking**: `bookingId`, `date`, `time`, `guestCount`, `status`, `tableNumber`, `preOrder`
- **Table**: `tableNumber`, `seats`
- **PreOrder**: `orderId`, `items`, `total`, `kitchenStartTime`
- **OrderItem**: `menuItemId`, `quantity`
- **MenuItem**: `id`, `name`, `category`, `description`, `price`, `preparationTime`, `imageUrl`

The app uses a sample customer and simulated table availability. A booking can have zero or one pre-order. Each pre-order contains one or more order items. Each order item refers to one menu item.

## Running the app
1. Install Node.js LTS.
2. In this folder, run `npm install`.
3. Run `npx expo start`.
4. Scan the QR code with Expo Go, or press `w` to open the web version.

## What we are not using
- No backend server or remote database in the first version.
- No authentication or user accounts.
- No payment provider.
- No additional state-management library; React state and context are enough for this small project.
- No live restaurant table inventory. Availability is simulated for demonstration and must be replaced by a real service before production use.
