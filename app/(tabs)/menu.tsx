import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { Card, DishImage, Heading, Screen } from '../../src/components';
import { formatPrice, menuItems } from '../../src/menu';
import { colors } from '../../src/theme';

export default function MenuScreen() {
  const router = useRouter();
  const categories = [...new Set(menuItems.map((item) => item.category))];
  return <Screen><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 25 }}>
    <Heading title="Our Menu" subtitle="Freshly prepared Uzbek favourites. Prices are in UZS." />
    {categories.map((category) => <View key={category}>
      <Text style={styles.category}>{category}</Text>
      {menuItems.filter((item) => item.category === category).map((item) => <Pressable key={item.id} onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}>
        <Card style={styles.dishCard}>
          <DishImage uri={item.imageUrl} style={styles.image} />
          <View style={styles.dishInfo}><View style={{ flex: 1 }}><Text style={styles.name}>{item.name}</Text><Text style={styles.description} numberOfLines={2}>{item.description}</Text><Text style={styles.price}>{formatPrice(item.price)}</Text></View><Text style={styles.chevron}>›</Text></View>
        </Card>
      </Pressable>)}
    </View>)}
  </ScrollView></Screen>;
}
const styles = StyleSheet.create({ category: { color: colors.primary, fontSize: 18, fontWeight: '800', marginBottom: 9, marginTop: 5 }, dishCard: { padding: 10 }, image: { height: 135 }, dishInfo: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 3, paddingTop: 10 }, name: { fontSize: 17, fontWeight: '800', color: colors.text }, description: { color: colors.muted, fontSize: 12, lineHeight: 17, marginTop: 3 }, price: { color: colors.primary, fontWeight: '800', marginTop: 7, fontSize: 14 }, chevron: { color: colors.primary, fontSize: 30, paddingHorizontal: 7 } });
