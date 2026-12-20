import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Heading, PrimaryButton, Screen } from '../src/components';
import { Booking, useBooking } from '../src/BookingContext';
import { formatPrice } from '../src/menu';
import { colors } from '../src/theme';

export default function ConfirmationScreen() {
  const router = useRouter();
  const { date, time, guestCount, cart, menuById, saveBooking } = useBooking();
  const [bookingId] = useState(() => `SR${Math.floor(1000 + Math.random() * 9000)}`);
  const [saved, setSaved] = useState(false);
  const total = useMemo(() => cart.reduce((sum, item) => sum + (menuById(item.menuItemId)?.price ?? 0) * item.quantity, 0), [cart, menuById]);
  useEffect(() => {
    if (saved || cart.length === 0) return;
    const booking: Booking = { bookingId, date, time, guestCount, status: 'Confirmed', tableNumber: 4, items: cart, total };
    saveBooking(booking).then(() => setSaved(true));
  }, [saved, cart, bookingId, date, time, guestCount, total, saveBooking]);
  return <Screen><ScrollView contentContainerStyle={styles.content}>
    <View style={styles.check}><Text style={styles.checkText}>✓</Text></View>
    <Heading title="Booking Confirmed!" subtitle="Your table reservation has been saved." />
    <Card>
      <Text style={styles.id}>Confirmation #{bookingId}</Text>
      <Text style={styles.detail}>Date: {date}</Text><Text style={styles.detail}>Time: {time}</Text><Text style={styles.detail}>Guests: {guestCount}</Text><Text style={styles.detail}>Table: 4</Text>
      <Text style={styles.subhead}>Pre-order for the kitchen</Text>
      {cart.map((item) => <Text key={item.menuItemId} style={styles.detail}>• {item.quantity} × {menuById(item.menuItemId)?.name}</Text>)}
      <View style={styles.totalRow}><Text style={styles.totalLabel}>Total</Text><Text style={styles.total}>{formatPrice(total)}</Text></View>
    </Card>
    <Text style={styles.note}>Please arrive a little before your reservation time. This is a classroom demo; the order is saved on this device and is not sent to a real kitchen.</Text>
    <PrimaryButton title="View My Bookings" onPress={() => router.replace('/(tabs)/bookings')} />
    <PrimaryButton title="Back to Home" onPress={() => router.replace('/(tabs)')} />
  </ScrollView></Screen>;
}
const styles = StyleSheet.create({ content: { paddingBottom: 28 }, check: { width: 68, height: 68, borderRadius: 34, backgroundColor: colors.paleGreen, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginTop: 25, marginBottom: 17 }, checkText: { color: colors.green, fontSize: 38, fontWeight: '900' }, id: { fontSize: 17, fontWeight: '900', color: colors.primary, marginBottom: 12 }, detail: { color: colors.text, fontSize: 14, marginTop: 8 }, subhead: { fontWeight: '800', color: colors.text, marginTop: 17, marginBottom: 3 }, totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 17, paddingTop: 13, borderTopWidth: 1, borderTopColor: colors.border }, totalLabel: { fontWeight: '800', color: colors.text }, total: { color: colors.primary, fontWeight: '900', fontSize: 17 }, note: { color: colors.muted, fontSize: 12, lineHeight: 18, marginVertical: 10 } });
