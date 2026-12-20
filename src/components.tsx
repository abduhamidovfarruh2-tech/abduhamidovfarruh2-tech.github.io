import React from 'react';
import { Image, ImageSourcePropType, ImageStyle, Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors } from './theme';

export function Screen({ children }: { children: React.ReactNode }) {
  return <View style={styles.screen}>{children}</View>;
}
export function Heading({ title, subtitle }: { title: string; subtitle?: string }) {
  return <View style={styles.heading}><Text style={styles.title}>{title}</Text>{subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}</View>;
}
export function PrimaryButton({ title, onPress, disabled = false }: { title: string; onPress: () => void; disabled?: boolean }) {
  return <Pressable onPress={onPress} disabled={disabled} style={[styles.button, disabled && styles.buttonDisabled]}><Text style={styles.buttonText}>{title}</Text></Pressable>;
}
export function SecondaryButton({ title, onPress }: { title: string; onPress: () => void }) {
  return <Pressable onPress={onPress} style={styles.secondaryButton}><Text style={styles.secondaryText}>{title}</Text></Pressable>;
}
export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}
export function DishImage({ uri, style }: { uri: string; style?: StyleProp<ImageStyle> }) {
  return <Image source={{ uri } as ImageSourcePropType} style={[styles.dishImage, style]} />;
}
export const commonStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  label: { fontSize: 14, color: colors.muted, marginBottom: 6 },
  value: { fontSize: 16, color: colors.text, fontWeight: '600' },
  section: { marginTop: 18, marginBottom: 8, fontSize: 18, fontWeight: '700', color: colors.text },
  input: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13, color: colors.text, fontSize: 16 },
});
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 20, paddingTop: 22 },
  heading: { marginBottom: 18 }, title: { fontSize: 27, lineHeight: 33, fontWeight: '800', color: colors.text },
  subtitle: { color: colors.muted, fontSize: 14, lineHeight: 20, marginTop: 5 },
  button: { backgroundColor: colors.primary, paddingVertical: 15, paddingHorizontal: 18, borderRadius: 14, alignItems: 'center', marginTop: 12 },
  buttonDisabled: { opacity: 0.45 }, buttonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
  secondaryButton: { borderColor: colors.primary, borderWidth: 1.5, paddingVertical: 14, borderRadius: 14, alignItems: 'center', marginTop: 10 },
  secondaryText: { color: colors.primary, fontWeight: '700', fontSize: 15 },
  card: { backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 14, marginBottom: 12 },
  dishImage: { width: '100%', height: 150, borderRadius: 12, backgroundColor: colors.border },
});
