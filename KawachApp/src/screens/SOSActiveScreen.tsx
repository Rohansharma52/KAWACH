import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, StatusBar, Vibration } from 'react-native';
import { useAppStore } from '../store/useAppStore';

export default function SOSActiveScreen({ navigation }: any) {
  const { emergencyContacts, setSosActive } = useAppStore();
  const pulse1 = useRef(new Animated.Value(1)).current;
  const pulse2 = useRef(new Animated.Value(1)).current;
  const pulse3 = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Vibration.vibrate([200, 100, 200, 100, 200], true);
    const animate = (val: Animated.Value, delay: number) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(val, { toValue: 1.8, duration: 1200, useNativeDriver: true }),
          Animated.timing(val, { toValue: 1, duration: 0, useNativeDriver: true }),
        ])
      ).start();
    };
    animate(pulse1, 0);
    animate(pulse2, 400);
    animate(pulse3, 800);
    return () => Vibration.cancel();
  }, []);

  const deactivate = () => {
    setSosActive(false);
    Vibration.cancel();
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0005" />

      {/* Pulse rings */}
      <View style={styles.pulseContainer}>
        <Animated.View style={[styles.ring, styles.ring3, { transform: [{ scale: pulse3 }] }]} />
        <Animated.View style={[styles.ring, styles.ring2, { transform: [{ scale: pulse2 }] }]} />
        <Animated.View style={[styles.ring, styles.ring1, { transform: [{ scale: pulse1 }] }]} />
        <View style={styles.centerCircle}>
          <Text style={styles.sosEmoji}>🚨</Text>
          <Text style={styles.sosText}>SOS</Text>
        </View>
      </View>

      <Text style={styles.title}>Help is on the way</Text>
      <Text style={styles.sub}>Emergency contacts have been alerted</Text>

      {/* Status chips */}
      <View style={styles.chipRow}>
        {[
          { icon: '📍', label: 'Location Sent' },
          { icon: '📲', label: 'SMS Sent' },
          { icon: '🎙️', label: 'Recording' },
        ].map(c => (
          <View key={c.label} style={styles.chip}>
            <Text style={styles.chipIcon}>{c.icon}</Text>
            <Text style={styles.chipText}>{c.label}</Text>
          </View>
        ))}
      </View>

      {/* Contacts */}
      <View style={styles.contactsCard}>
        <Text style={styles.contactsTitle}>ALERTS SENT TO</Text>
        {emergencyContacts.length > 0 ? emergencyContacts.map((c, i) => (
          <View key={c.id} style={[styles.contactRow, i < emergencyContacts.length - 1 && styles.contactBorder]}>
            <View style={styles.contactAvatar}>
              <Text style={styles.contactAvatarText}>{c.name[0]}</Text>
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{c.name}</Text>
              <Text style={styles.contactPhone}>{c.phone}</Text>
            </View>
            <Text style={styles.contactSent}>✅</Text>
          </View>
        )) : (
          <Text style={styles.noContacts}>No emergency contacts set</Text>
        )}
      </View>

      <TouchableOpacity style={styles.safeBtn} onPress={deactivate}>
        <Text style={styles.safeBtnText}>I'm Safe — Deactivate SOS</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0005', alignItems: 'center', paddingHorizontal: 24, paddingTop: 60 },
  pulseContainer: { alignItems: 'center', justifyContent: 'center', width: 200, height: 200, marginBottom: 32 },
  ring: { position: 'absolute', borderRadius: 100 },
  ring1: { width: 140, height: 140, backgroundColor: '#FF2D5530' },
  ring2: { width: 140, height: 140, backgroundColor: '#FF2D5520' },
  ring3: { width: 140, height: 140, backgroundColor: '#FF2D5510' },
  centerCircle: { width: 110, height: 110, borderRadius: 55, backgroundColor: '#FF2D55', alignItems: 'center', justifyContent: 'center', shadowColor: '#FF2D55', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 1, shadowRadius: 20, elevation: 15 },
  sosEmoji: { fontSize: 28 },
  sosText: { color: '#FFFFFF', fontWeight: '900', fontSize: 20, letterSpacing: 3 },
  title: { fontSize: 28, fontWeight: '900', color: '#FF2D55', textAlign: 'center', marginBottom: 8 },
  sub: { fontSize: 14, color: '#8A8A9A', textAlign: 'center', marginBottom: 24 },
  chipRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#FF2D5515', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 50, borderWidth: 1, borderColor: '#FF2D5533' },
  chipIcon: { fontSize: 14 },
  chipText: { color: '#FF2D55', fontSize: 11, fontWeight: '700' },
  contactsCard: { backgroundColor: '#1A0A0A', borderRadius: 20, padding: 18, width: '100%', marginBottom: 24, borderWidth: 1, borderColor: '#FF2D5522' },
  contactsTitle: { color: '#4A4A5A', fontSize: 11, fontWeight: '700', letterSpacing: 2, marginBottom: 14 },
  contactRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  contactBorder: { borderBottomWidth: 1, borderBottomColor: '#2A1A1A' },
  contactAvatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#FF2D5522', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  contactAvatarText: { color: '#FF2D55', fontWeight: '700', fontSize: 16 },
  contactInfo: { flex: 1 },
  contactName: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  contactPhone: { color: '#8A8A9A', fontSize: 12 },
  contactSent: { fontSize: 18 },
  noContacts: { color: '#4A4A5A', fontSize: 13 },
  safeBtn: { width: '100%', borderWidth: 1, borderColor: '#3A3A4A', borderRadius: 16, paddingVertical: 18, alignItems: 'center' },
  safeBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});
