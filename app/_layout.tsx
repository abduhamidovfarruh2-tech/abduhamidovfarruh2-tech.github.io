import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { BookingProvider } from '../src/BookingContext';
import { menuItems } from '../src/menu';

export default function RootLayout() {
  return (
    <BookingProvider menuItems={menuItems}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </BookingProvider>
  );
}
