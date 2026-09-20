import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Vibration } from 'react-native';
import { colors } from '../theme/colors';

const CALLERS = ['Mom', 'Dad', 'Police', 'Friend', 'Boss'];

export default function FakeCallScreen({ navigation }: any) {
  const [selectedCaller, setSelectedCaller] = useState('Mom');
  const [delay, setDelay] = useState(5);
  const [ringing, setRinging] = useState(false);
  const [inCall, setInCall] = useState(false);
  const [callTime, setCallTime] = useState(0);
  const slideAnim = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    if (ringing) {
      Vibration.vibrate([500, 500, 500, 500], true);
      Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true }).start();
    } else {
      Vibration.cancel();
    }
  }, [ringing]);

  useEffect(() => {
    let timer: any;
    if (inCall) {
      timer = setInterval(() => setCallTime((t) => t + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [inCall]);

  const startFakeCall = () => {
    setTimeout(() => setRinging(true), delay * 1000);
  };

  const answer = () => {
    setRinging(false);
    setInCall(true);
  };

  const endCall = () => {
    setInCall(false);
    setCallTime(0);
    navigation.goBack();
  };

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  if (inCall) {
    return (
      <View style={styles.callScreen}>
        <Text style={styles.callName}>{selectedCaller}</Text>
        <Text style={styles.callStatus}>On call • {formatTime(callTime)}</Text>
        <TouchableOpacity style={styles.endBtn} onPress={endCall}>
          <Text style={styles.endBtnText}>📵</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (ringing) {
    return (
      <Animated.View style={[styles.callScreen, { transform: [{ translateY: slideAnim }] }]}>
        <Text style={styles.incomingLabel}>Incoming Call</Text>
        <Text style={styles.callName}>{selectedCaller}</Text>
        <Text style={styles.callSub}>Mobile</Text>
        <View style={styles.callActions}>
          <TouchableOpacity style={styles.declineBtn} onPress={() => { setRinging(false); navigation.goBack(); }}>
            <Text style={styles.callActionIcon}>📵</Text>
            <Text style={styles.callActionLabel}>Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.acceptBtn} onPress={answer}>
            <Text style={styles.callActionIcon}>📞</Text>
            <Text style={styles.callActionLabel}>Accept</Text>
          </TouchableOpacity>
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
      <Text style={styles.sub}>Escape any uncomfortable situation</Text>

      <Text style={styles.label}>Caller Name</Text>
      <View style={styles.callerRow}>
        {CALLERS.map((c) => (
          <TouchableOpacity
            key={c}
            style={[styles.callerBtn, selectedCaller === c && styles.callerBtnActive]}
            onPress={() => setSelectedCaller(c)}
          >
            <Text style={[styles.callerText, selectedCaller === c && styles.callerTextActive]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Call in...</Text>
      <View style={styles.delayRow}>
        {[5, 10, 30, 60].map((d) => (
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
        <Text style={styles.startBtnText}>Start Fake Call</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24, paddingTop: 56 },
  back: { marginBottom: 24 },
  backText: { color: colors.primary, fontSize: 15 },
  title: { fontSize: 28, fontWeight: '900', color: colors.text, marginBottom: 8 },
  sub: { fontSize: 14, color: colors.textSecondary, marginBottom: 32 },
  label: { color: colors.textSecondary, fontSize: 13, fontWeight: '600', marginBottom: 12, letterSpacing: 1 },
  callerRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 32 },
  callerBtn: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 50, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  callerBtnActive: { borderColor: colors.primary, backgroundColor: colors.primaryDim },
  callerText: { color: colors.textSecondary, fontWeight: '600' },
  callerTextActive: { color: colors.primary },
  delayRow: { flexDirection: 'row', gap: 12, marginBottom: 40 },
  delayBtn: { flex: 1, paddingVertical: 14, borderRadius: 12, backgroundColor: colors.card, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  delayBtnActive: { borderColor: colors.primary, backgroundColor: colors.primaryDim },
  delayText: { color: colors.textSecondary, fontWeight: '700' },
  delayTextActive: { color: colors.primary },
  startBtn: { backgroundColor: colors.primary, borderRadius: 16, paddingVertical: 18, alignItems: 'center' },
  startBtnText: { color: colors.background, fontWeight: '900', fontSize: 16 },
  callScreen: { flex: 1, backgroundColor: '#0A0A14', alignItems: 'center', justifyContent: 'center' },
  incomingLabel: { color: colors.textSecondary, fontSize: 14, marginBottom: 16 },
  callName: { fontSize: 40, fontWeight: '900', color: colors.text, marginBottom: 8 },
  callSub: { color: colors.textSecondary, fontSize: 14, marginBottom: 60 },
  callStatus: { color: colors.success, fontSize: 16, marginBottom: 60 },
  callActions: { flexDirection: 'row', gap: 60 },
  declineBtn: { alignItems: 'center' },
  acceptBtn: { alignItems: 'center' },
  callActionIcon: { fontSize: 52, marginBottom: 8 },
  callActionLabel: { color: colors.textSecondary, fontSize: 13 },
  endBtn: { marginTop: 60 },
  endBtnText: { fontSize: 64 },
});
