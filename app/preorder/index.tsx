import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { Card, Heading, PrimaryButton, Screen } from '../../src/components';
import { formatPrice } from '../../src/menu';
import { useBooking } from '../../src/BookingContext';
import { colors } from '../../src/theme';

export default function PreOrderScreen() {
  const router = useRouter();
  const { cart, changeQuantity, menuById, date, time, guestCount } = useBooking();
  const [error, setError] = useState('');
  const total = useMemo(() => cart.reduce((sum, item) => sum + (menuById(item.menuItemId)?.price ?? 0) * item.quantity, 0), [cart, menuById]);
const submit = () => {
  if (cart.length === 0) {
    setError('Please add at least one dish. You can choose dishes from the Menu tab.');
    return;
  }

  const bookingDate = new Date(`${date}T${time}:00`);
  const hoursUntil =
    (bookingDate.getTime() - Date.now()) / (1000 * 60 * 60);

  if (Number.isNaN(bookingDate.getTime())) {
    setError('Please enter a valid booking date.');
    return;
  }

  if (hoursUntil < 2) {
    setError('The kitchen needs at least 2 hours to prepare your pre-order. Please choose a later booking time.');
    return;
  }

  setError('');
  router.push('/confirmation');
};
  return <Screen><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 25 }}>
    <Heading title="Your Pre-order" subtitle={`Booking: ${date} at ${time} · ${guestCount} guests`} />
    {cart.length === 0 ? <Card><Text style={styles.empty}>Your pre-order is empty. Add dishes from the Menu.</Text><PrimaryButton title="Browse menu" onPress={() => router.push('/(tabs)/menu')} /></Card> : cart.map((cartItem) => {
      const item = menuById(cartItem.menuItemId);
      if (!item) return null;
      return <Card key={item.id}><View style={styles.row}><View style={{ flex: 1 }}><Text style={styles.name}>{item.name}</Text><Text style={styles.price}>{formatPrice(item.price)} each</Text></View><View style={styles.quantity}><Pressable onPress={() => changeQuantity(item.id, -1)} style={styles.counter}><Text style={styles.counterText}>−</Text></Pressable><Text style={styles.qty}>{cartItem.quantity}</Text><Pressable onPress={() => changeQuantity(item.id, 1)} style={styles.counter}><Text style={styles.counterText}>+</Text></Pressable></View></View><Text style={styles.subtotal}>Subtotal: {formatPrice(item.price * cartItem.quantity)}</Text></Card>;
    })}
    <Card><View style={styles.row}><Text style={styles.totalLabel}>Total</Text><Text style={styles.total}>{formatPrice(total)}</Text></View></Card>
    <Text style={styles.kitchen}>Kitchen note: each dish and its quantity will be shown in the booking details. Pre-orders must be submitted at least 2 hours before the reservation.</Text>
    {!!error && <Text style={styles.error}>{error}</Text>}
    <PrimaryButton title="Confirm pre-order and booking" onPress={submit} />
  </ScrollView></Screen>;
}
const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }, name: { fontSize: 17, fontWeight: '800', color: colors.text }, price: { color: colors.muted, marginTop: 4, fontSize: 13 }, quantity: { flexDirection: 'row', alignItems: 'center', gap: 12 }, counter: { width: 34, height: 34, borderRadius: 10, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' }, counterText: { color: colors.primary, fontSize: 21, fontWeight: '700' }, qty: { fontSize: 16, fontWeight: '800', color: colors.text }, subtotal: { color: colors.muted, marginTop: 10, fontSize: 13 }, totalLabel: { color: colors.text, fontSize: 17, fontWeight: '800' }, total: { color: colors.primary, fontSize: 19, fontWeight: '900' }, kitchen: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 4, marginBottom: 5 }, error: { color: colors.primaryDark, backgroundColor: colors.paleRed, padding: 12, borderRadius: 10, marginTop: 10, lineHeight: 19 }, empty: { color: colors.muted, lineHeight: 20 } });
