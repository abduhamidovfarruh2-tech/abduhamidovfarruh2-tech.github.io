import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View, Pressable } from 'react-native';
import { Heading, PrimaryButton, Screen } from '../../src/components';
import { useBooking } from '../../src/BookingContext';
import { colors } from '../../src/theme';

const times = ['17:00', '18:00', '19:00', '20:00', '21:00'];
export default function BookingScreen() {
  const router = useRouter();
  const { date, setDate, time, setTime, guestCount, setGuestCount } = useBooking();
  const [message, setMessage] = useState('');
  const [available, setAvailable] = useState(false);
const checkAvailability = () => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    setMessage('Enter the date in YYYY-MM-DD format.');
    setAvailable(false);
    return;
  }

  if (time === '19:00') {
    setMessage('No table is available at 19:00. Please choose another time.');
    setAvailable(false);
    return;
  }

  setMessage(`A table is available for ${guestCount} guests at ${time}.`);
  setAvailable(true);
};
  return <Screen><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 28 }}>
    <Heading title="Book a Table" subtitle="Choose your date, time and party size." />
    <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
    <TextInput value={date} onChangeText={(value) => { setDate(value); setAvailable(false); }} style={styles.input} placeholder="2026-12-25" />
    <Text style={styles.label}>Choose a time</Text>
    <View style={styles.choices}>{times.map((value) => <Pressable key={value} onPress={() => { setTime(value); setAvailable(false); }} style={[styles.choice, time === value && styles.choiceSelected]}><Text style={[styles.choiceText, time === value && styles.choiceTextSelected]}>{value}</Text></Pressable>)}</View>
    <Text style={styles.label}>Number of guests</Text>
    <View style={styles.guestRow}><Pressable onPress={() => setGuestCount(Math.max(1, guestCount - 1))} style={styles.counter}><Text style={styles.counterText}>−</Text></Pressable><Text style={styles.guestCount}>{guestCount}</Text><Pressable onPress={() => setGuestCount(Math.min(12, guestCount + 1))} style={styles.counter}><Text style={styles.counterText}>+</Text></Pressable></View>
    <PrimaryButton title="Check availability" onPress={checkAvailability} />
    {!!message && <View style={[styles.message, available ? styles.success : styles.warning]}><Text style={styles.messageText}>{message}</Text></View>}
    {available && <PrimaryButton title="Continue to pre-order" onPress={() => router.push('/preorder')} />}
    <Text style={styles.note}>Demo note: availability is simulated. The 18:00 time is used to demonstrate the alternative-time message.</Text>
  </ScrollView></Screen>;
}
const styles = StyleSheet.create({ label: { color: colors.text, fontWeight: '800', marginTop: 17, marginBottom: 8 }, input: { backgroundColor: 'white', borderColor: colors.border, borderWidth: 1, borderRadius: 12, padding: 14, fontSize: 16, color: colors.text }, choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, choice: { paddingVertical: 11, paddingHorizontal: 16, borderWidth: 1, borderColor: colors.border, borderRadius: 11, backgroundColor: 'white' }, choiceSelected: { backgroundColor: colors.primary, borderColor: colors.primary }, choiceText: { color: colors.text, fontWeight: '700' }, choiceTextSelected: { color: 'white' }, guestRow: { flexDirection: 'row', alignItems: 'center', gap: 20 }, counter: { width: 42, height: 42, borderRadius: 12, backgroundColor: 'white', borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' }, counterText: { fontSize: 23, color: colors.primary, fontWeight: '700' }, guestCount: { fontSize: 20, fontWeight: '800', color: colors.text }, message: { borderRadius: 12, padding: 13, marginTop: 14 }, success: { backgroundColor: colors.paleGreen }, warning: { backgroundColor: colors.paleRed }, messageText: { color: colors.text, lineHeight: 20, fontWeight: '600' }, note: { color: colors.muted, fontSize: 12, lineHeight: 17, marginTop: 15 } });
