import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Vibration, StatusBar } from 'react-native';

const CALLERS = [
  { name: 'Mom', emoji: '👩' },
  { name: 'Dad', emoji: '👨' },
  { name: 'Police', emoji: '👮' },
  { name: 'Friend', emoji: '🧑' },
  { name: 'Boss', emoji: '💼' },
];
const DELAYS = [5, 10, 30, 60];

export default function FakeCallScreen({ navigation }: any) {
  const [caller, setCaller] = useState(CALLERS[0]);
  const [delay, setDelay] = useState(5);
  const [phase, setPhase] = useState<'setup' | 'ringing' | 'call'>('setup');
  const [callTime, setCallTime] = useState(0);
  const slideAnim = useRef(new Animated.Value(800)).current;
  const ringPulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (phase === 'ringing') {
      Vibration.vibrate([400, 400, 400, 400, 400, 400], true);
      Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, tension: 50 }).start();
      Animated.loop(
        Animated.sequence([
          Animated.timing(ringPulse, { toValue: 1.15, duration: 500, useNativeDriver: true }),
          Animated.timing(ringPulse, { toValue: 1, duration: 500, useNativeDriver: true }),
        ])
      ).start();
    } else {
      Vibration.cancel();
    }
  }, [phase]);

  useEffect(() => {
    let t: any;
    if (phase === 'call') t = setInterval(() => setCallTime(c => c + 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const startFakeCall = () => {
    setTimeout(() => setPhase('ringing'), delay * 1000);
  };

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  if (phase === 'call') {
    return (
      <View style={styles.callScreen}>
        <StatusBar barStyle="light-content" backgroundColor="#0A0A14" />
        <Text style={styles.callEmoji}>{caller.emoji}</Text>
        <Text style={styles.callName}>{caller.name}</Text>
        <Text style={styles.callTimer}>{fmt(callTime)}</Text>
        <Text style={styles.callStatus}>On call</Text>
        <View style={styles.callActions}>
          <TouchableOpacity style={styles.muteBtn}><Text style={styles.callActionIcon}>🔇</Text><Text style={styles.callActionLabel}>Mute</Text></TouchableOpacity>
          <TouchableOpacity style={styles.endBtn} onPress={() => { setPhase('setup'); setCallTime(0); navigation.goBack(); }}>
            <Text style={styles.endIcon}>📵</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.speakerBtn}><Text style={styles.callActionIcon}>🔊</Text><Text style={styles.callActionLabel}>Speaker</Text></TouchableOpacity>
        </View>
      </View>
    );
  }

  if (phase === 'ringing') {
    return (
      <Animated.View style={[styles.callScreen, { transform: [{ translateY: slideAnim }] }]}>
        <StatusBar barStyle="light-content" backgroundColor="#0A0A14" />
        <Text style={styles.incomingLabel}>Incoming Call</Text>
        <Animated.Text style={[styles.callEmoji, { transform: [{ scale: ringPulse }] }]}>{caller.emoji}</Animated.Text>
        <Text style={styles.callName}>{caller.name}</Text>
        <Text style={styles.callSub}>Mobile • India</Text>
        <View style={styles.ringActions}>
          <View style={styles.ringActionWrap}>
            <TouchableOpacity style={styles.declineBtn} onPress={() => { setPhase('setup'); navigation.goBack(); }}>
              <Text style={styles.ringIcon}>📵</Text>
            </TouchableOpacity>
            <Text style={styles.ringLabel}>Decline</Text>
          </View>
          <View style={styles.ringActionWrap}>
            <TouchableOpacity style={styles.acceptBtn} onPress={() => setPhase('call')}>
              <Text style={styles.ringIcon}>📞</Text>
            </TouchableOpacity>
            <Text style={styles.ringLabel}>Accept</Text>
          </View>
        </View>
      </Animated.View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Fake Call 📞</Text>
      <Text style={styles.sub}>Escape any uncomfortable situation instantly</Text>

      <Text style={styles.label}>Choose Caller</Text>
      <View style={styles.callerGrid}>
        {CALLERS.map((c) => (
          <TouchableOpacity
            key={c.name}
            style={[styles.callerCard, caller.name === c.name && styles.callerCardActive]}
            onPress={() => setCaller(c)}
          >
            <Text style={styles.callerEmoji}>{c.emoji}</Text>
            <Text style={[styles.callerName, caller.name === c.name && styles.callerNameActive]}>{c.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Call in...</Text>
      <View style={styles.delayRow}>
        {DELAYS.map((d) => (
          <TouchableOpacity
            key={d}
            style={[styles.delayBtn, delay === d && styles.delayBtnActive]}
            onPress={() => setDelay(d)}
          >
            <Text style={[styles.delayText, delay === d && styles.delayTextActive]}>{d}s</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.startBtn} onPress={startFakeCall}>
        <Text style={styles.startBtnText}>📞  Start Fake Call in {delay}s</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F', padding: 24, paddingTop: 56 },
  back: { marginBottom: 20 },
  backText: { color: '#00D4FF', fontSize: 15 },
  title: { fontSize: 26, fontWeight: '900', color: '#FFFFFF', marginBottom: 4 },
  sub: { fontSize: 13, color: '#8A8A9A', marginBottom: 28 },
  label: { color: '#4A4A5A', fontSize: 11, fontWeight: '700', letterSpacing: 2, marginBottom: 14 },
  callerGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 28 },
  callerCard: { width: '18%', aspectRatio: 1, borderRadius: 16, backgroundColor: '#12121A', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#1E1E2E' },
  callerCardActive: { borderColor: '#00D4FF', backgroundColor: '#00D4FF15' },
  callerEmoji: { fontSize: 24, marginBottom: 4 },
  callerName: { color: '#4A4A5A', fontSize: 9, fontWeight: '600' },
  callerNameActive: { color: '#00D4FF' },
  delayRow: { flexDirection: 'row', gap: 12, marginBottom: 36 },
  delayBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: '#12121A', alignItems: 'center', borderWidth: 1, borderColor: '#1E1E2E' },
  delayBtnActive: { borderColor: '#00D4FF', backgroundColor: '#00D4FF15' },
  delayText: { color: '#4A4A5A', fontWeight: '700', fontSize: 15 },
  delayTextActive: { color: '#00D4FF' },
  startBtn: { backgroundColor: '#00D4FF', borderRadius: 16, paddingVertical: 18, alignItems: 'center' },
  startBtnText: { color: '#0A0A0F', fontWeight: '900', fontSize: 16 },
  callScreen: { flex: 1, backgroundColor: '#0A0A14', alignItems: 'center', justifyContent: 'center' },
  incomingLabel: { color: '#8A8A9A', fontSize: 14, marginBottom: 20, letterSpacing: 1 },
  callEmoji: { fontSize: 80, marginBottom: 16 },
  callName: { fontSize: 36, fontWeight: '900', color: '#FFFFFF', marginBottom: 8 },
  callSub: { color: '#8A8A9A', fontSize: 14, marginBottom: 8 },
  callTimer: { fontSize: 22, color: '#00FF88', fontWeight: '700', marginBottom: 4 },
  callStatus: { color: '#8A8A9A', fontSize: 13, marginBottom: 60 },
  callActions: { flexDirection: 'row', gap: 40, alignItems: 'center' },
  muteBtn: { alignItems: 'center' },
  speakerBtn: { alignItems: 'center' },
  callActionIcon: { fontSize: 44 },
  callActionLabel: { color: '#8A8A9A', fontSize: 12, marginTop: 6 },
  endBtn: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#FF2D55', alignItems: 'center', justifyContent: 'center' },
  endIcon: { fontSize: 32 },
  ringActions: { flexDirection: 'row', gap: 80, marginTop: 60 },
  ringActionWrap: { alignItems: 'center', gap: 10 },
  declineBtn: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#FF2D55', alignItems: 'center', justifyContent: 'center' },
  acceptBtn: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#00FF88', alignItems: 'center', justifyContent: 'center' },
  ringIcon: { fontSize: 32 },
  ringLabel: { color: '#8A8A9A', fontSize: 13 },
});
