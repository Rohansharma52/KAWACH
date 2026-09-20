import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, StatusBar } from 'react-native';
import { colors } from '../theme/colors';
import { useAppStore } from '../store/useAppStore';

export default function SOSActiveScreen({ navigation }: any) {
  const { emergencyContacts, sosMessage, setSosActive } = useAppStore();
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.15, duration: 700, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const deactivate = () => {
    setSosActive(false);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A0008" />

      <Animated.View style={[styles.pulseRing, { transform: [{ scale: pulse }] }]} />

      <Text style={styles.emoji}>🚨</Text>
      <Text style={styles.title}>Help is on the way</Text>
      <Text style={styles.sub}>Your emergency contacts have been alerted</Text>

      <View style={styles.contactsBox}>
        <Text style={styles.contactsTitle}>Alerts sent to:</Text>
        {emergencyContacts.length > 0 ? (
          emergencyContacts.map((c) => (
            <View key={c.id} style={styles.contactRow}>
              <Text style={styles.contactIcon}>✅</Text>
              <Text style={styles.contactName}>{c.name}</Text>
              <Text style={styles.contactPhone}>{c.phone}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.noContacts}>No emergency contacts set. Go to Settings.</Text>
        )}
      </View>

      <View style={styles.statusRow}>
        <View style={styles.statusItem}>
          <Text style={styles.statusIcon}>📍</Text>
          <Text style={styles.statusText}>Location Shared</Text>
        </View>
        <View style={styles.statusItem}>
          <Text style={styles.statusIcon}>🎙️</Text>
          <Text style={styles.statusText}>Recording</Text>
        </View>
        <View style={styles.statusItem}>
          <Text style={styles.statusIcon}>📲</Text>
          <Text style={styles.statusText}>SMS Sent</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.deactivateBtn} onPress={deactivate}>
        <Text style={styles.deactivateText}>I'm Safe — Deactivate SOS</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0005', alignItems: 'center', justifyContent: 'center', padding: 24 },
  pulseRing: { position: 'absolute', width: 300, height: 300, borderRadius: 150, backgroundColor: colors.dangerGlow },
  emoji: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 30, fontWeight: '900', color: colors.danger, textAlign: 'center', marginBottom: 8 },
  sub: { fontSize: 15, color: colors.textSecondary, textAlign: 'center', marginBottom: 32 },
  contactsBox: { backgroundColor: colors.card, borderRadius: 16, padding: 20, width: '100%', marginBottom: 24 },
  contactsTitle: { color: colors.textSecondary, fontSize: 12, fontWeight: '700', marginBottom: 12, letterSpacing: 1 },
  contactRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  contactIcon: { fontSize: 16, marginRight: 10 },
  contactName: { color: colors.text, fontWeight: '700', flex: 1 },
  contactPhone: { color: colors.textSecondary, fontSize: 13 },
  noContacts: { color: colors.textMuted, fontSize: 13 },
  statusRow: { flexDirection: 'row', gap: 16, marginBottom: 40 },
  statusItem: { alignItems: 'center', backgroundColor: colors.card, borderRadius: 12, padding: 14, flex: 1 },
  statusIcon: { fontSize: 22, marginBottom: 6 },
  statusText: { color: colors.textSecondary, fontSize: 11, textAlign: 'center' },
  deactivateBtn: { borderWidth: 1, borderColor: colors.border, borderRadius: 50, paddingHorizontal: 32, paddingVertical: 16 },
  deactivateText: { color: colors.text, fontWeight: '700', fontSize: 14 },
});
