import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Heading, PrimaryButton, Screen } from '../../src/components';
import { formatPrice } from '../../src/menu';
import { useBooking } from '../../src/BookingContext';
import { colors } from '../../src/theme';

export default function BookingsScreen() {
  const { bookings, menuById } = useBooking();
  const router = useRouter();
  return <Screen><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
    <Heading title="My Bookings" subtitle="Your upcoming table reservations." />
    {bookings.length === 0 ? <Card style={styles.empty}><Text style={styles.emptyIcon}>▣</Text><Text style={styles.emptyTitle}>No bookings yet</Text><Text style={styles.emptyText}>When you reserve a table, your booking details will appear here.</Text><PrimaryButton title="Book a table" onPress={() => router.push('/booking')} /></Card> : bookings.map((booking) => <Card key={booking.bookingId}>
      <View style={styles.row}><Text style={styles.bookingId}>Booking #{booking.bookingId}</Text><Text style={styles.status}>CONFIRMED</Text></View>
      <Text style={styles.detail}>{booking.date} · {booking.time}</Text><Text style={styles.detail}>{booking.guestCount} guests · Table {booking.tableNumber}</Text>
      <Text style={styles.subhead}>Pre-order</Text>
      {booking.items.map((item) => <Text key={item.menuItemId} style={styles.detail}>• {item.quantity} × {menuById(item.menuItemId)?.name ?? 'Menu item'}</Text>)}
      <View style={[styles.row, { marginTop: 10 }]}><Text style={styles.totalLabel}>Total</Text><Text style={styles.total}>{formatPrice(booking.total)}</Text></View>
    </Card>)}
  </ScrollView></Screen>;
}
const styles = StyleSheet.create({ empty: { alignItems: 'center', paddingVertical: 30 }, emptyIcon: { fontSize: 34, color: colors.primary }, emptyTitle: { fontSize: 19, fontWeight: '800', color: colors.text, marginTop: 8 }, emptyText: { textAlign: 'center', color: colors.muted, lineHeight: 20, marginTop: 6 }, row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, bookingId: { fontSize: 16, fontWeight: '800', color: colors.text }, status: { color: colors.green, fontSize: 10, fontWeight: '900', backgroundColor: colors.paleGreen, padding: 6, borderRadius: 7 }, detail: { color: colors.muted, fontSize: 14, marginTop: 7 }, subhead: { color: colors.text, fontWeight: '800', marginTop: 15 }, totalLabel: { color: colors.text, fontWeight: '700' }, total: { color: colors.primary, fontWeight: '900', fontSize: 16 } });
