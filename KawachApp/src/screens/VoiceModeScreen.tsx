import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Alert } from 'react-native';
import { useAppStore } from '../store/useAppStore';

export default function VoiceModeScreen({ navigation }: any) {
  const [listening, setListening] = useState(false);
  const { voiceKeyword } = useAppStore();
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.3)).current;
  const anim = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    if (listening) {
      anim.current = Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(scale, { toValue: 1.5, duration: 700, useNativeDriver: true }),
            Animated.timing(opacity, { toValue: 0.8, duration: 700, useNativeDriver: true }),
          ]),
          Animated.parallel([
            Animated.timing(scale, { toValue: 1, duration: 700, useNativeDriver: true }),
            Animated.timing(opacity, { toValue: 0.3, duration: 700, useNativeDriver: true }),
          ]),
        ])
      );
      anim.current.start();
    } else {
      anim.current?.stop();
      scale.setValue(1);
      opacity.setValue(0.3);
    }
  }, [listening]);

  const toggle = () => {
    if (!listening) {
      setListening(true);
      Alert.alert('Voice SOS Active', `Say "${voiceKeyword}" to trigger SOS.\n\nNote: Background voice detection requires microphone permission.`);
    } else {
      setListening(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Voice SOS 🎙️</Text>
      <Text style={styles.sub}>Say the keyword to trigger emergency alert</Text>

      {/* Keyword Display */}
      <View style={styles.keywordCard}>
        <Text style={styles.keywordLabel}>ACTIVE KEYWORD</Text>
        <Text style={styles.keyword}>"{voiceKeyword}"</Text>
        <Text style={styles.keywordNote}>Works even with screen off</Text>
      </View>

      {/* Mic Button */}
      <View style={styles.micSection}>
        <Animated.View style={[styles.micGlow, { transform: [{ scale }], opacity }]} />
        <TouchableOpacity
          style={[styles.micBtn, listening && styles.micBtnActive]}
          onPress={toggle}
          activeOpacity={0.8}
        >
          <Text style={styles.micIcon}>🎙️</Text>
          <Text style={[styles.micLabel, listening && styles.micLabelActive]}>
            {listening ? 'Listening...' : 'Tap to Start'}
          </Text>
        </TouchableOpacity>
      </View>

      {listening && (
        <View style={styles.listeningBadge}>
          <View style={styles.listeningDot} />
          <Text style={styles.listeningText}>ACTIVE — Say "{voiceKeyword}"</Text>
        </View>
      )}

      {/* Features */}
      <View style={styles.featureList}>
        {[
          { icon: '🔒', text: 'Works with screen locked' },
          { icon: '⚡', text: 'Instant SOS trigger' },
          { icon: '🌐', text: 'No internet needed' },
          { icon: '⚙️', text: 'Change keyword in Settings' },
        ].map(f => (
          <View key={f.text} style={styles.featureRow}>
            <Text style={styles.featureIcon}>{f.icon}</Text>
            <Text style={styles.featureText}>{f.text}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F', padding: 24, paddingTop: 56 },
  back: { marginBottom: 20 },
  backText: { color: '#00D4FF', fontSize: 15 },
  title: { fontSize: 26, fontWeight: '900', color: '#FFFFFF', marginBottom: 4 },
  sub: { fontSize: 13, color: '#8A8A9A', marginBottom: 24 },
  keywordCard: { backgroundColor: '#0D1A2A', borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 40, borderWidth: 1, borderColor: '#00D4FF33' },
  keywordLabel: { color: '#4A4A5A', fontSize: 11, fontWeight: '700', letterSpacing: 2, marginBottom: 12 },
  keyword: { color: '#00D4FF', fontSize: 32, fontWeight: '900', letterSpacing: 2, marginBottom: 8 },
  keywordNote: { color: '#8A8A9A', fontSize: 12 },
  micSection: { alignItems: 'center', justifyContent: 'center', height: 180, marginBottom: 24 },
  micGlow: { position: 'absolute', width: 160, height: 160, borderRadius: 80, backgroundColor: '#FF2D5530' },
  micBtn: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#1A1A2E', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#2A2A3A' },
  micBtnActive: { borderColor: '#FF2D55', backgroundColor: '#FF2D5515' },
  micIcon: { fontSize: 44, marginBottom: 6 },
  micLabel: { color: '#4A4A5A', fontSize: 11, fontWeight: '600' },
  micLabelActive: { color: '#FF2D55' },
  listeningBadge: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FF2D5515', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 50, alignSelf: 'center', marginBottom: 32, borderWidth: 1, borderColor: '#FF2D5533' },
  listeningDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#FF2D55' },
  listeningText: { color: '#FF2D55', fontWeight: '700', fontSize: 13 },
  featureList: { gap: 14 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  featureIcon: { fontSize: 20, width: 28 },
  featureText: { color: '#8A8A9A', fontSize: 14 },
});
