
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Heading, Screen } from '../../../src/components';
import { useBooking } from '../../../src/BookingContext';
import { formatPrice } from '../../../src/menu';
import { colors } from '../../../src/theme';

export default function KitchenScreen() {
  const { bookings, menuById } = useBooking();

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container}>
        <Heading
          title="Kitchen Dashboard"
          subtitle="Incoming restaurant pre-orders"
        />

        {bookings.length === 0 ? (
          <Card>
            <Text style={styles.text}>No pre-orders yet.</Text>
          </Card>
        ) : (
          bookings.map((booking) => (
            <Card key={booking.bookingId}>
              <Text style={styles.title}>
                Booking #{booking.bookingId}
              </Text>

              <Text style={styles.text}>
                {booking.date} · {booking.time}
              </Text>
              <Text style={styles.text}>
                {booking.guestCount} guests · Table {booking.tableNumber}
              </Text>

              <View style={styles.divider} />

              <Text style={styles.heading}>Dishes to prepare</Text>

              {booking.items.map((orderItem) => {
                const item = menuById(orderItem.menuItemId);

                return (
                  <View key={orderItem.menuItemId} style={styles.row}>
                    <Text style={styles.text}>
                      {item?.name ?? 'Unknown dish'}
                    </Text>
                    <Text style={styles.quantity}>
                      × {orderItem.quantity}
                    </Text>
                  </View>
                );
              })}

              <View style={styles.divider} />

              <View style={styles.row}>
                <Text style={styles.heading}>Total</Text>
                <Text style={styles.total}>
                  {formatPrice(booking.total)}
                </Text>
              </View>
            </Card>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { paddingBottom: 25, gap: 12 },
  title: {
    fontSize: 19,
    fontWeight: '900',
    color: colors.primary,
    marginBottom: 8,
  },
  heading: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 8,
  },
  text: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  quantity: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
  },
  total: {
    fontSize: 17,
    fontWeight: '900',
    color: colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 10,
  },
});
