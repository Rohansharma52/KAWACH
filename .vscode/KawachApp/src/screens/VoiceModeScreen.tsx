import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { colors } from '../theme/colors';
import { useAppStore } from '../store/useAppStore';

export default function VoiceModeScreen({ navigation }: any) {
  const [listening, setListening] = useState(false);
  const { voiceKeyword } = useAppStore();
  const pulse = useRef(new Animated.Value(1)).current;
  const anim = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    if (listening) {
      anim.current = Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { toValue: 1.4, duration: 600, useNativeDriver: true }),
          Animated.timing(pulse, { toValue: 1, duration: 600, useNativeDriver: true }),
        ])
      );
      anim.current.start();
    } else {
      anim.current?.stop();
      pulse.setValue(1);
    }
  }, [listening]);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Voice SOS 🎙️</Text>
      <Text style={styles.sub}>Say the keyword to trigger SOS instantly</Text>

      <View style={styles.keywordBox}>
        <Text style={styles.keywordLabel}>Active Keyword</Text>
        <Text style={styles.keyword}>"{voiceKeyword}"</Text>
      </View>

      <View style={styles.micWrap}>
        <Animated.View style={[styles.micGlow, { transform: [{ scale: pulse }], opacity: listening ? 1 : 0 }]} />
        <TouchableOpacity
          style={[styles.micBtn, listening && styles.micBtnActive]}
          onPress={() => setListening(!listening)}
        >
          <Text style={styles.micIcon}>🎙️</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.micStatus}>
        {listening ? '🔴 Listening...' : 'Tap to start listening'}
      </Text>

      <View style={styles.infoList}>
        {[
          '✅ Works with screen off',
          '✅ Triggers full SOS sequence',
          '✅ No internet needed',
          '⚙️ Change keyword in Settings',
        ].map((t) => (
          <Text key={t} style={styles.infoItem}>{t}</Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24, paddingTop: 56, alignItems: 'center' },
  back: { alignSelf: 'flex-start', marginBottom: 24 },
  backText: { color: colors.primary, fontSize: 15 },
  title: { fontSize: 28, fontWeight: '900', color: colors.text, marginBottom: 8, alignSelf: 'flex-start' },
  sub: { fontSize: 14, color: colors.textSecondary, marginBottom: 32, alignSelf: 'flex-start' },
  keywordBox: { backgroundColor: colors.card, borderRadius: 16, padding: 20, alignItems: 'center', marginBottom: 48, width: '100%', borderWidth: 1, borderColor: colors.primaryGlow },
  keywordLabel: { color: colors.textSecondary, fontSize: 12, marginBottom: 8 },
  keyword: { color: colors.primary, fontSize: 28, fontWeight: '900', letterSpacing: 2 },
  micWrap: { alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  micGlow: { position: 'absolute', width: 160, height: 160, borderRadius: 80, backgroundColor: colors.dangerGlow },
  micBtn: { width: 110, height: 110, borderRadius: 55, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.border },
  micBtnActive: { borderColor: colors.danger, backgroundColor: colors.dangerDim },
  micIcon: { fontSize: 44 },
  micStatus: { color: colors.textSecondary, fontSize: 15, marginBottom: 40 },
  infoList: { alignSelf: 'flex-start', gap: 12 },
  infoItem: { color: colors.textSecondary, fontSize: 14 },
});
