import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { colors } from '../theme/colors';
import { useAppStore } from '../store/useAppStore';
import SOSButton from '../components/SOSButton';
import CountdownOverlay from '../components/CountdownOverlay';

const quickActions = [
  { icon: '📞', label: 'Fake Call', screen: 'FakeCall' },
  { icon: '📍', label: 'Live Track', screen: 'LiveTrack' },
  { icon: '🚕', label: 'Travel', screen: 'TravelMode' },
  { icon: '🎙️', label: 'Voice', screen: 'VoiceMode' },
  { icon: '🔒', label: 'Proof Locker', screen: 'ProofLocker' },
];

export default function HomeScreen({ navigation }: any) {
  const [showCountdown, setShowCountdown] = useState(false);
  const { userName, sosActive, setSosActive, shakeSOSEnabled, voiceSOSEnabled } = useAppStore();

  const handleSOS = () => setShowCountdown(true);

  const confirmSOS = () => {
    setShowCountdown(false);
    setSosActive(true);
    navigation.navigate('SOSActive');
  };

  const cancelSOS = () => setShowCountdown(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {showCountdown && <CountdownOverlay onConfirm={confirmSOS} onCancel={cancelSOS} />}

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {userName || 'User'} 👋</Text>
          <Text style={styles.safeText}>You are safe</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={styles.settingsBtn}>
          <Text style={styles.settingsIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Status pills */}
      <View style={styles.pillRow}>
        <View style={[styles.pill, shakeSOSEnabled && styles.pillActive]}>
          <Text style={styles.pillText}>📳 Shake SOS</Text>
        </View>
        <View style={[styles.pill, voiceSOSEnabled && styles.pillActive]}>
          <Text style={styles.pillText}>🎙️ Voice SOS</Text>
        </View>
      </View>

      {/* SOS Button */}
      <View style={styles.sosWrap}>
        <SOSButton onPress={handleSOS} />
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsWrap}>
        <Text style={styles.actionsTitle}>Quick Actions</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.actionsRow}>
          {quickActions.map((a) => (
            <TouchableOpacity
              key={a.label}
              style={styles.actionCard}
              onPress={() => navigation.navigate(a.screen)}
            >
              <Text style={styles.actionIcon}>{a.icon}</Text>
              <Text style={styles.actionLabel}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* AI Alert Banner */}
      <TouchableOpacity style={styles.aiBanner}>
        <Text style={styles.aiBannerIcon}>🧠</Text>
        <View>
          <Text style={styles.aiBannerTitle}>AI Protection Active</Text>
          <Text style={styles.aiBannerSub}>Monitoring for danger zones & sounds</Text>
        </View>
        <Text style={styles.aiBannerArrow}>›</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingTop: 56 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 24, marginBottom: 20 },
  greeting: { fontSize: 22, fontWeight: '800', color: colors.text },
  safeText: { fontSize: 13, color: colors.success, marginTop: 4 },
  settingsBtn: { padding: 8 },
  settingsIcon: { fontSize: 22 },
  pillRow: { flexDirection: 'row', paddingHorizontal: 24, gap: 10, marginBottom: 32 },
  pill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 7, borderRadius: 50, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  pillActive: { borderColor: colors.primary, backgroundColor: colors.primaryDim },
  pillText: { color: colors.textSecondary, fontSize: 12, fontWeight: '600' },
  sosWrap: { alignItems: 'center', marginBottom: 40 },
  actionsWrap: { paddingHorizontal: 24, marginBottom: 20 },
  actionsTitle: { color: colors.textSecondary, fontSize: 13, fontWeight: '600', marginBottom: 14, letterSpacing: 1 },
  actionsRow: { gap: 12, paddingRight: 24 },
  actionCard: { backgroundColor: colors.card, borderRadius: 18, padding: 18, alignItems: 'center', width: 90, borderWidth: 1, borderColor: colors.border },
  actionIcon: { fontSize: 28, marginBottom: 8 },
  actionLabel: { color: colors.textSecondary, fontSize: 11, fontWeight: '600', textAlign: 'center' },
  aiBanner: { marginHorizontal: 24, backgroundColor: colors.card, borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.primaryGlow },
  aiBannerIcon: { fontSize: 28, marginRight: 14 },
  aiBannerTitle: { color: colors.text, fontWeight: '700', fontSize: 14 },
  aiBannerSub: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
  aiBannerArrow: { marginLeft: 'auto', color: colors.primary, fontSize: 22 },
});
