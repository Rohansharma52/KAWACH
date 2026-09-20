import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, StatusBar, Animated, Dimensions, Alert,
} from 'react-native';
import { useAppStore } from '../store/useAppStore';
import CountdownOverlay from '../components/CountdownOverlay';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }: any) {
  const [showCountdown, setShowCountdown] = useState(false);
  const { userName, shakeSOSEnabled, voiceSOSEnabled, setSosActive } = useAppStore();
  const pulse = useRef(new Animated.Value(1)).current;
  const glow = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(pulse, { toValue: 1.06, duration: 1000, useNativeDriver: true }),
          Animated.timing(glow, { toValue: 0.8, duration: 1000, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(pulse, { toValue: 1, duration: 1000, useNativeDriver: true }),
          Animated.timing(glow, { toValue: 0.4, duration: 1000, useNativeDriver: true }),
        ]),
      ])
    ).start();
  }, []);

  const confirmSOS = () => {
    setShowCountdown(false);
    setSosActive(true);
    navigation.navigate('SOSActive');
  };

  const quickActions = [
    { icon: '📞', label: 'Fake Call', color: '#1A2A3A', border: '#00D4FF', onPress: () => navigation.navigate('FakeCall') },
    { icon: '🎙️', label: 'Voice SOS', color: '#1A1A2E', border: '#7C3AED', onPress: () => navigation.navigate('VoiceMode') },
    { icon: '🚨', label: 'Alert Zone', color: '#2A1A1A', border: '#FF2D55', onPress: () => Alert.alert('AI Alert', 'Scanning nearby danger zones...') },
    { icon: '👥', label: 'Community', color: '#1A2A1A', border: '#00FF88', onPress: () => Alert.alert('Community', 'Coming in Phase 2!') },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0F" />
      {showCountdown && <CountdownOverlay onConfirm={confirmSOS} onCancel={() => setShowCountdown(false)} />}

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, {userName || 'User'} 👋</Text>
            <View style={styles.safeRow}>
              <View style={styles.safeDot} />
              <Text style={styles.safeText}>Shield Active</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.avatarBtn}>
            <Text style={styles.avatarText}>{(userName?.[0] || 'U').toUpperCase()}</Text>
          </TouchableOpacity>
        </View>

        {/* Status Pills */}
        <View style={styles.pillRow}>
          <View style={[styles.pill, shakeSOSEnabled && styles.pillOn]}>
            <Text style={styles.pillDot}>●</Text>
            <Text style={styles.pillText}>Shake SOS</Text>
          </View>
          <View style={[styles.pill, voiceSOSEnabled && styles.pillOn]}>
            <Text style={styles.pillDot}>●</Text>
            <Text style={styles.pillText}>Voice SOS</Text>
          </View>
          <View style={[styles.pill, styles.pillOn]}>
            <Text style={styles.pillDot}>●</Text>
            <Text style={styles.pillText}>AI Guard</Text>
          </View>
        </View>

        {/* SOS Button */}
        <View style={styles.sosSection}>
          <Animated.View style={[styles.sosRing3, { opacity: glow, transform: [{ scale: pulse }] }]} />
          <Animated.View style={[styles.sosRing2, { opacity: glow }]} />
          <TouchableOpacity
            style={styles.sosBtn}
            onPress={() => setShowCountdown(true)}
            activeOpacity={0.9}
          >
            <Animated.View style={[styles.sosBtnInner, { transform: [{ scale: pulse }] }]}>
              <Text style={styles.sosLabel}>SOS</Text>
              <Text style={styles.sosSub}>Tap to activate</Text>
            </Animated.View>
          </TouchableOpacity>
        </View>

        {/* Quick Actions Grid */}
        <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
        <View style={styles.grid}>
          {quickActions.map((a) => (
            <TouchableOpacity
              key={a.label}
              style={[styles.gridCard, { backgroundColor: a.color, borderColor: a.border }]}
              onPress={a.onPress}
              activeOpacity={0.8}
            >
              <Text style={styles.gridIcon}>{a.icon}</Text>
              <Text style={styles.gridLabel}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* AI Banner */}
        <TouchableOpacity style={styles.aiBanner} activeOpacity={0.8}>
          <View style={styles.aiLeft}>
            <Text style={styles.aiIcon}>🧠</Text>
            <View>
              <Text style={styles.aiTitle}>AI Protection Active</Text>
              <Text style={styles.aiSub}>Danger zones • Sound detection • Smart alerts</Text>
            </View>
          </View>
          <View style={styles.aiLive}>
            <View style={styles.aiDot} />
            <Text style={styles.aiLiveText}>LIVE</Text>
          </View>
        </TouchableOpacity>

        {/* Safety Score */}
        <View style={styles.scoreCard}>
          <View style={styles.scoreLeft}>
            <Text style={styles.scoreTitle}>Safety Score</Text>
            <Text style={styles.scoreSub}>Based on your setup</Text>
          </View>
          <View style={styles.scoreRight}>
            <Text style={styles.scoreNum}>87</Text>
            <Text style={styles.scoreMax}>/100</Text>
          </View>
          <View style={styles.scoreBarBg}>
            <View style={[styles.scoreBarFill, { width: '87%' }]} />
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  scroll: { paddingBottom: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 56, paddingBottom: 16 },
  greeting: { fontSize: 24, fontWeight: '800', color: '#FFFFFF', marginBottom: 4 },
  safeRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  safeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#00FF88' },
  safeText: { color: '#00FF88', fontSize: 13, fontWeight: '600' },
  avatarBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#00D4FF22', borderWidth: 1.5, borderColor: '#00D4FF', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#00D4FF', fontWeight: '900', fontSize: 18 },
  pillRow: { flexDirection: 'row', paddingHorizontal: 24, gap: 8, marginBottom: 24 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 50, backgroundColor: '#12121A', borderWidth: 1, borderColor: '#2A2A3A' },
  pillOn: { borderColor: '#00D4FF33', backgroundColor: '#00D4FF11' },
  pillDot: { color: '#00D4FF', fontSize: 8 },
  pillText: { color: '#8A8A9A', fontSize: 11, fontWeight: '600' },
  sosSection: { alignItems: 'center', justifyContent: 'center', height: 260, marginBottom: 32 },
  sosRing3: { position: 'absolute', width: 240, height: 240, borderRadius: 120, backgroundColor: '#FF2D5515' },
  sosRing2: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: '#FF2D5525' },
  sosBtn: { width: 170, height: 170, borderRadius: 85, backgroundColor: '#FF2D55', alignItems: 'center', justifyContent: 'center', shadowColor: '#FF2D55', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 1, shadowRadius: 30, elevation: 20 },
  sosBtnInner: { alignItems: 'center' },
  sosLabel: { fontSize: 44, fontWeight: '900', color: '#FFFFFF', letterSpacing: 4 },
  sosSub: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 4, letterSpacing: 1 },
  sectionTitle: { color: '#3A3A4A', fontSize: 11, fontWeight: '700', letterSpacing: 2, paddingHorizontal: 24, marginBottom: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, gap: 12, marginBottom: 24 },
  gridCard: { width: (width - 52) / 2, borderRadius: 20, padding: 20, borderWidth: 1, alignItems: 'flex-start' },
  gridIcon: { fontSize: 32, marginBottom: 12 },
  gridLabel: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  aiBanner: { marginHorizontal: 24, backgroundColor: '#0D1A2A', borderRadius: 18, padding: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#00D4FF33', marginBottom: 16 },
  aiLeft: { flexDirection: 'row', alignItems: 'center', gap: 14, flex: 1 },
  aiIcon: { fontSize: 32 },
  aiTitle: { color: '#FFFFFF', fontWeight: '700', fontSize: 14, marginBottom: 3 },
  aiSub: { color: '#8A8A9A', fontSize: 11 },
  aiLive: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  aiDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#00FF88' },
  aiLiveText: { color: '#00FF88', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  scoreCard: { marginHorizontal: 24, backgroundColor: '#12121A', borderRadius: 18, padding: 20, borderWidth: 1, borderColor: '#1E1E2E' },
  scoreLeft: { marginBottom: 12 },
  scoreTitle: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  scoreSub: { color: '#8A8A9A', fontSize: 12, marginTop: 2 },
  scoreRight: { position: 'absolute', right: 20, top: 20, flexDirection: 'row', alignItems: 'flex-end' },
  scoreNum: { color: '#00D4FF', fontSize: 36, fontWeight: '900' },
  scoreMax: { color: '#4A4A5A', fontSize: 16, marginBottom: 4 },
  scoreBarBg: { height: 6, backgroundColor: '#1E1E2E', borderRadius: 3, marginTop: 8 },
  scoreBarFill: { height: 6, backgroundColor: '#00D4FF', borderRadius: 3 },
});
