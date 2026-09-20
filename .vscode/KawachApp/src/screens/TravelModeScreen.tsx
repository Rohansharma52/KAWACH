import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { colors } from '../theme/colors';

export default function TravelModeScreen({ navigation }: any) {
  const [active, setActive] = useState(false);
  const [destination, setDestination] = useState('');
  const [eta, setEta] = useState(30);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    let timer: any;
    if (active) {
      timer = setInterval(() => setElapsed((e) => e + 1), 60000); // every minute
    }
    return () => clearInterval(timer);
  }, [active]);

  const progress = Math.min((elapsed / eta) * 100, 100);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Travel Mode 🚕</Text>
      <Text style={styles.sub}>Smart safety for your journey</Text>

      {!active ? (
        <View>
          <Text style={styles.label}>Destination</Text>
          <TextInput
            style={styles.input}
            placeholder="Where are you going?"
            placeholderTextColor={colors.textMuted}
            value={destination}
            onChangeText={setDestination}
          />
          <Text style={styles.label}>Expected travel time (minutes)</Text>
          <View style={styles.etaRow}>
            {[15, 30, 45, 60, 90].map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.etaBtn, eta === t && styles.etaBtnActive]}
                onPress={() => setEta(t)}
              >
                <Text style={[styles.etaText, eta === t && styles.etaTextActive]}>{t}m</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.featureList}>
            {[
              '📍 Route tracking active',
              '⚠️ Route deviation alert',
              '⏱️ Safety check-in timer',
              '🚨 Auto SOS if no response',
            ].map((f) => (
              <View key={f} style={styles.featureItem}>
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.startBtn, !destination && styles.startBtnDisabled]}
            onPress={() => destination && setActive(true)}
          >
            <Text style={styles.startBtnText}>Start Travel Mode</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View>
          <View style={styles.activeCard}>
            <View style={styles.activeDotRow}>
              <View style={styles.activeDot} />
              <Text style={styles.activeLabel}>Travel Mode Active</Text>
            </View>
            <Text style={styles.destText}>📍 {destination}</Text>
            <Text style={styles.etaLabel}>ETA: {eta - elapsed} min remaining</Text>

            {/* Progress bar */}
            <View style={styles.progressBg}>
              <View style={[styles.progressFill, { width: `${progress}%` as any }]} />
            </View>
          </View>

          <View style={styles.statusGrid}>
            {[
              { icon: '🛰️', label: 'GPS', value: 'Active' },
              { icon: '📡', label: 'Route', value: 'On Track' },
              { icon: '⏱️', label: 'Check-in', value: `${15 - (elapsed % 15)}m` },
            ].map((s) => (
              <View key={s.label} style={styles.statusCard}>
                <Text style={styles.statusIcon}>{s.icon}</Text>
                <Text style={styles.statusLabel}>{s.label}</Text>
                <Text style={styles.statusValue}>{s.value}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.checkInBtn}>
            <Text style={styles.checkInText}>✅ I'm Safe — Check In</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.stopBtn} onPress={() => { setActive(false); setElapsed(0); }}>
            <Text style={styles.stopBtnText}>End Journey</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24, paddingTop: 56 },
  back: { marginBottom: 24 },
  backText: { color: colors.primary, fontSize: 15 },
  title: { fontSize: 28, fontWeight: '900', color: colors.text, marginBottom: 8 },
  sub: { fontSize: 14, color: colors.textSecondary, marginBottom: 28 },
  label: { color: colors.textSecondary, fontSize: 13, fontWeight: '600', marginBottom: 10, letterSpacing: 1 },
  input: { backgroundColor: colors.card, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, color: colors.text, fontSize: 15, marginBottom: 24 },
  etaRow: { flexDirection: 'row', gap: 10, marginBottom: 28 },
  etaBtn: { flex: 1, paddingVertical: 12, borderRadius: 10, backgroundColor: colors.card, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  etaBtnActive: { borderColor: colors.primary, backgroundColor: colors.primaryDim },
  etaText: { color: colors.textSecondary, fontWeight: '700' },
  etaTextActive: { color: colors.primary },
  featureList: { marginBottom: 28 },
  featureItem: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  featureText: { color: colors.textSecondary, fontSize: 14 },
  startBtn: { backgroundColor: colors.primary, borderRadius: 16, paddingVertical: 18, alignItems: 'center' },
  startBtnDisabled: { opacity: 0.4 },
  startBtnText: { color: colors.background, fontWeight: '900', fontSize: 16 },
  activeCard: { backgroundColor: colors.card, borderRadius: 20, padding: 20, marginBottom: 20, borderWidth: 1, borderColor: colors.primaryGlow },
  activeDotRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  activeDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.success, marginRight: 8 },
  activeLabel: { color: colors.success, fontWeight: '700', fontSize: 13 },
  destText: { color: colors.text, fontSize: 18, fontWeight: '800', marginBottom: 6 },
  etaLabel: { color: colors.textSecondary, fontSize: 13, marginBottom: 16 },
  progressBg: { height: 6, backgroundColor: colors.border, borderRadius: 3 },
  progressFill: { height: 6, backgroundColor: colors.primary, borderRadius: 3 },
  statusGrid: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  statusCard: { flex: 1, backgroundColor: colors.card, borderRadius: 14, padding: 14, alignItems: 'center' },
  statusIcon: { fontSize: 22, marginBottom: 6 },
  statusLabel: { color: colors.textMuted, fontSize: 11, marginBottom: 4 },
  statusValue: { color: colors.success, fontWeight: '700', fontSize: 13 },
  checkInBtn: { backgroundColor: colors.success + '22', borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: colors.success },
  checkInText: { color: colors.success, fontWeight: '800', fontSize: 15 },
  stopBtn: { backgroundColor: colors.card, borderRadius: 14, paddingVertical: 16, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  stopBtnText: { color: colors.textSecondary, fontWeight: '700', fontSize: 15 },
});
