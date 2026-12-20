import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { DishImage, Heading, PrimaryButton, Screen, SecondaryButton } from '../../src/components';
import { formatPrice, menuItems } from '../../src/menu';
import { useBooking } from '../../src/BookingContext';
import { colors } from '../../src/theme';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addItem } = useBooking();
  const item = menuItems.find((dish) => dish.id === id);
  if (!item) return <Screen><Heading title="Dish not found" /><SecondaryButton title="Back to menu" onPress={() => router.back()} /></Screen>;
  return <Screen><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 25 }}>
    <SecondaryButton title="‹  Back to menu" onPress={() => router.back()} />
    <DishImage uri={item.imageUrl} style={styles.image} />
    <Text style={styles.category}>{item.category}</Text><Heading title={item.name} subtitle={item.description} />
    <Text style={styles.price}>{formatPrice(item.price)}</Text>
    <Text style={styles.prep}>Preparation time: about {item.preparationTime} minutes</Text>
    <PrimaryButton title="Add to pre-order" onPress={() => { addItem(item.id); router.push('/preorder'); }} />
  </ScrollView></Screen>;
}
const styles = StyleSheet.create({ image: { height: 230, marginTop: 16, marginBottom: 18 }, category: { color: colors.primary, fontWeight: '800', marginBottom: 7 }, price: { color: colors.primary, fontSize: 22, fontWeight: '900' }, prep: { color: colors.muted, marginTop: 9, fontSize: 14 } });
