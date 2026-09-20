import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';

export default function TravelModeScreen() {
  const [active, setActive] = useState(false);
  const [destination, setDestination] = useState('');
  const [eta, setEta] = useState(30);
  const [elapsed, setElapsed] = useState(0);
  const [checkIns, setCheckIns] = useState(0);

  useEffect(() => {
    let t: any;
    if (active) t = setInterval(() => setElapsed(e => e + 1), 60000);
    return () => clearInterval(t);
  }, [active]);

  useEffect(() => {
    if (active && elapsed > 0 && elapsed % 15 === 0) {
      Alert.alert('Safety Check-in', 'Are you safe?', [
        { text: "I'm Safe ✅", onPress: () => setCheckIns(c => c + 1) },
        { text: '🚨 Need Help', onPress: () => Alert.alert('SOS', 'Activating SOS...') },
      ]);
    }
  }, [elapsed]);

  const progress = Math.min((elapsed / eta) * 100, 100);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Travel Mode 🚕</Text>
      <Text style={styles.sub}>Smart safety for every journey</Text>

      {!active ? (
        <>
          <Text style={styles.label}>DESTINATION</Text>
          <TextInput
            style={styles.input}
            placeholder="Where are you going?"
            placeholderTextColor="#3A3A4A"
            value={destination}
            onChangeText={setDestination}
          />

          <Text style={styles.label}>TRAVEL TIME</Text>
          <View style={styles.etaRow}>
            {[15, 30, 45, 60, 90].map((t) => (
              <TouchableOpacity key={t} style={[styles.etaBtn, eta === t && styles.etaBtnActive]} onPress={() => setEta(t)}>
                <Text style={[styles.etaText, eta === t && styles.etaTextActive]}>{t}m</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.featureBox}>
            {['📍 Live route tracking', '⚠️ Route deviation alert', '⏱️ Auto check-in every 15 min', '🚨 SOS if no response'].map(f => (
              <View key={f} style={styles.featureRow}>
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.startBtn, !destination && styles.startBtnOff]}
            onPress={() => destination && setActive(true)}
          >
            <Text style={styles.startBtnText}>Start Journey</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <View style={styles.activeCard}>
            <View style={styles.activeHeader}>
              <View style={styles.activeDotRow}>
                <View style={styles.activeDot} />
                <Text style={styles.activeLabel}>Journey Active</Text>
              </View>
              <Text style={styles.checkInCount}>{checkIns} check-ins</Text>
            </View>
            <Text style={styles.destText}>📍 {destination}</Text>
            <Text style={styles.etaRemain}>ETA: {Math.max(0, eta - elapsed)} min remaining</Text>
            <View style={styles.progressBg}>
              <View style={[styles.progressFill, { width: `${progress}%` as any }]} />
            </View>
            <Text style={styles.progressPct}>{Math.round(progress)}% complete</Text>
          </View>

          <View style={styles.statsRow}>
            {[
              { icon: '🛰️', label: 'GPS', value: 'Active', color: '#00FF88' },
              { icon: '📡', label: 'Route', value: 'On Track', color: '#00D4FF' },
              { icon: '⏱️', label: 'Next Check', value: `${15 - (elapsed % 15)}m`, color: '#FFB800' },
            ].map(s => (
              <View key={s.label} style={styles.statCard}>
                <Text style={styles.statIcon}>{s.icon}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
                <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.checkInBtn} onPress={() => setCheckIns(c => c + 1)}>
            <Text style={styles.checkInText}>✅  I'm Safe — Check In</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.endBtn} onPress={() => { setActive(false); setElapsed(0); setCheckIns(0); }}>
            <Text style={styles.endBtnText}>End Journey</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F', padding: 24, paddingTop: 56 },
  title: { fontSize: 26, fontWeight: '900', color: '#FFFFFF', marginBottom: 4 },
  sub: { fontSize: 13, color: '#8A8A9A', marginBottom: 28 },
  label: { color: '#4A4A5A', fontSize: 11, fontWeight: '700', letterSpacing: 2, marginBottom: 12 },
  input: { backgroundColor: '#12121A', borderRadius: 14, paddingHorizontal: 18, paddingVertical: 16, color: '#FFFFFF', fontSize: 15, marginBottom: 24, borderWidth: 1, borderColor: '#1E1E2E' },
  etaRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  etaBtn: { flex: 1, paddingVertical: 13, borderRadius: 12, backgroundColor: '#12121A', alignItems: 'center', borderWidth: 1, borderColor: '#1E1E2E' },
  etaBtnActive: { borderColor: '#00D4FF', backgroundColor: '#00D4FF15' },
  etaText: { color: '#4A4A5A', fontWeight: '700' },
  etaTextActive: { color: '#00D4FF' },
  featureBox: { backgroundColor: '#12121A', borderRadius: 16, padding: 16, marginBottom: 24, borderWidth: 1, borderColor: '#1E1E2E' },
  featureRow: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#1E1E2E' },
  featureText: { color: '#8A8A9A', fontSize: 14 },
  startBtn: { backgroundColor: '#00D4FF', borderRadius: 16, paddingVertical: 18, alignItems: 'center' },
  startBtnOff: { opacity: 0.4 },
  startBtnText: { color: '#0A0A0F', fontWeight: '900', fontSize: 16 },
  activeCard: { backgroundColor: '#0D1A0D', borderRadius: 20, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: '#00FF8833' },
  activeHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  activeDotRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  activeDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#00FF88' },
  activeLabel: { color: '#00FF88', fontWeight: '700', fontSize: 13 },
  checkInCount: { color: '#8A8A9A', fontSize: 12 },
  destText: { color: '#FFFFFF', fontSize: 18, fontWeight: '800', marginBottom: 6 },
  etaRemain: { color: '#8A8A9A', fontSize: 13, marginBottom: 14 },
  progressBg: { height: 6, backgroundColor: '#1E1E2E', borderRadius: 3 },
  progressFill: { height: 6, backgroundColor: '#00D4FF', borderRadius: 3 },
  progressPct: { color: '#4A4A5A', fontSize: 11, marginTop: 6, textAlign: 'right' },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  statCard: { flex: 1, backgroundColor: '#12121A', borderRadius: 14, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#1E1E2E' },
  statIcon: { fontSize: 22, marginBottom: 6 },
  statLabel: { color: '#4A4A5A', fontSize: 10, marginBottom: 4 },
  statValue: { fontWeight: '700', fontSize: 13 },
  checkInBtn: { backgroundColor: '#00FF8815', borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#00FF8844' },
  checkInText: { color: '#00FF88', fontWeight: '800', fontSize: 15 },
  endBtn: { backgroundColor: '#12121A', borderRadius: 14, paddingVertical: 16, alignItems: 'center', borderWidth: 1, borderColor: '#1E1E2E' },
  endBtnText: { color: '#8A8A9A', fontWeight: '700', fontSize: 15 },
});
