import { useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, PrimaryButton, Screen, SecondaryButton } from '../../src/components';
import { colors } from '../../src/theme';

export default function HomeScreen() {
  const router = useRouter();
  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 28 }}>
        <Text style={styles.eyebrow}>WELCOME TO</Text>
        <Text style={styles.brand}>Silk Road Kitchen</Text>
        <Text style={styles.subtitle}>A taste of traditional Uzbekistan</Text>
        <ImageBackground source={{ uri: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=1200' }} imageStyle={{ borderRadius: 20 }} style={styles.hero}>
          <View style={styles.heroShade} />
          <View style={styles.heroText}><Text style={styles.heroTitle}>Good food,</Text><Text style={styles.heroTitle}>warm company.</Text><Text style={styles.heroSub}>Traditional favourites, freshly prepared.</Text></View>
        </ImageBackground>
        <Card>
          <Text style={styles.cardTitle}>Welcome in!</Text>
          <Text style={styles.body}>Explore our menu, reserve a table, and pre-order your favourite dishes before you arrive.</Text>
          <PrimaryButton title="Book a table" onPress={() => router.push('/booking')} />
          <SecondaryButton title="View menu" onPress={() => router.push('/(tabs)/menu')} />
        </Card>
        <View style={styles.infoRow}>
          <View style={styles.infoBox}><Text style={styles.infoLabel}>OPENING HOURS</Text><Text style={styles.infoValue}>Daily · 11:00–23:00</Text></View>
          <View style={styles.infoBox}><Text style={styles.infoLabel}>LOCATION</Text><Text style={styles.infoValue}>Tashkent, Uzbekistan</Text></View>
        </View>
      </ScrollView>
    </Screen>
  );
}
const styles = StyleSheet.create({
  eyebrow: { color: colors.primary, fontWeight: '800', letterSpacing: 2, fontSize: 11 },
  brand: { fontSize: 31, fontWeight: '900', color: colors.text, marginTop: 3 },
  subtitle: { color: colors.muted, marginTop: 3, marginBottom: 17, fontSize: 15 },
  hero: { height: 190, justifyContent: 'flex-end', overflow: 'hidden', marginBottom: 16 },
  heroShade: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(25,15,10,0.38)', borderRadius: 20 },
  heroText: { padding: 18 }, heroTitle: { color: 'white', fontSize: 27, fontWeight: '900' }, heroSub: { color: 'white', marginTop: 5, fontSize: 13 },
  cardTitle: { fontSize: 19, color: colors.text, fontWeight: '800' }, body: { color: colors.muted, lineHeight: 21, marginTop: 6 },
  infoRow: { flexDirection: 'row', gap: 10 }, infoBox: { flex: 1, backgroundColor: colors.surface, borderRadius: 14, borderWidth: 1, borderColor: colors.border, padding: 12 },
  infoLabel: { fontSize: 10, letterSpacing: 1, color: colors.muted, fontWeight: '800' }, infoValue: { fontSize: 13, color: colors.text, fontWeight: '700', marginTop: 5 },
});
