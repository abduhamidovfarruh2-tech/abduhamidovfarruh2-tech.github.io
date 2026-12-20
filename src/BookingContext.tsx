import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { MenuItem } from './menu';

type CartItem = { menuItemId: string; quantity: number };
export type Booking = {
  bookingId: string;
  date: string;
  time: string;
  guestCount: number;
  status: 'Confirmed';
  tableNumber: number;
  items: CartItem[];
  total: number;
};
type BookingContextType = {
  date: string; setDate: (value: string) => void;
  time: string; setTime: (value: string) => void;
  guestCount: number; setGuestCount: (value: number) => void;
  cart: CartItem[];
  addItem: (id: string) => void;
  changeQuantity: (id: string, amount: number) => void;
  clearCart: () => void;
  bookings: Booking[];
  saveBooking: (booking: Booking) => Promise<void>;
  menuById: (id: string) => MenuItem | undefined;
};
const BookingContext = createContext<BookingContextType | null>(null);
const STORAGE_KEY = 'silk-road-kitchen-bookings';
function nextFridayDate() {
  const date = new Date();
  const daysUntilFriday = (5 - date.getDay() + 7) % 7 || 7;
  date.setDate(date.getDate() + daysUntilFriday);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function BookingProvider({ children, menuItems }: { children: React.ReactNode; menuItems: MenuItem[] }) {
  const [date, setDate] = useState(nextFridayDate());
  const [time, setTime] = useState('19:00');
  const [guestCount, setGuestCount] = useState(4);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((saved) => {
      if (saved) setBookings(JSON.parse(saved) as Booking[]);
    }).catch(() => undefined);
  }, []);

  const addItem = (id: string) => setCart((current) => {
    const found = current.find((item) => item.menuItemId === id);
    if (found) return current.map((item) => item.menuItemId === id ? { ...item, quantity: item.quantity + 1 } : item);
    return [...current, { menuItemId: id, quantity: 1 }];
  });
  const changeQuantity = (id: string, amount: number) => setCart((current) => current
    .map((item) => item.menuItemId === id ? { ...item, quantity: item.quantity + amount } : item)
    .filter((item) => item.quantity > 0));
  const clearCart = () => setCart([]);
  const saveBooking = async (booking: Booking) => {
    const updated = [booking, ...bookings];
    setBookings(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setCart([]);
  };
  const value = useMemo(() => ({
    date, setDate, time, setTime, guestCount, setGuestCount, cart, addItem,
    changeQuantity, clearCart, bookings, saveBooking,
    menuById: (id: string) => menuItems.find((item) => item.id === id),
  }), [date, time, guestCount, cart, bookings, menuItems]);
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used inside BookingProvider');
  return context;
}
