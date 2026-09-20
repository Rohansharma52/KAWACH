import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Vibration } from 'react-native';

interface Props {
  onConfirm: () => void;
  onCancel: () => void;
}

export default function CountdownOverlay({ onConfirm, onCancel }: Props) {
  const [count, setCount] = useState(3);
  const scale = useRef(new Animated.Value(1.5)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }).start();
    Vibration.vibrate([100, 100, 100], true);

    const interval = setInterval(() => {
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.4, duration: 100, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 400, useNativeDriver: true }),
      ]).start();

      setCount(c => {
        if (c <= 1) {
          clearInterval(interval);
          Vibration.cancel();
          onConfirm();
          return 0;
        }
        return c - 1;
      });
    }, 1000);

    return () => { clearInterval(interval); Vibration.cancel(); };
  }, []);

  return (
    <Animated.View style={[styles.overlay, { opacity }]}>
      <View style={styles.card}>
        <Text style={styles.title}>SOS Activating</Text>
        <Animated.Text style={[styles.count, { transform: [{ scale }] }]}>{count}</Animated.Text>
        <Text style={styles.sub}>Sending alert to emergency contacts</Text>
        <View style={styles.dotsRow}>
          {[3, 2, 1].map(n => (
            <View key={n} style={[styles.dot, count <= n && styles.dotActive]} />
          ))}
        </View>
        <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.92)', alignItems: 'center', justifyContent: 'center', zIndex: 999 },
  card: { backgroundColor: '#1A0A0A', borderRadius: 28, padding: 40, alignItems: 'center', width: '80%', borderWidth: 1, borderColor: '#FF2D5533' },
  title: { color: '#FF2D55', fontSize: 18, fontWeight: '800', marginBottom: 24, letterSpacing: 1 },
  count: { fontSize: 96, fontWeight: '900', color: '#FF2D55', lineHeight: 100 },
  sub: { color: '#8A8A9A', fontSize: 13, textAlign: 'center', marginTop: 16, marginBottom: 20 },
  dotsRow: { flexDirection: 'row', gap: 10, marginBottom: 32 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#2A1A1A' },
  dotActive: { backgroundColor: '#FF2D55' },
  cancelBtn: { backgroundColor: '#2A1A1A', borderRadius: 50, paddingHorizontal: 40, paddingVertical: 14, borderWidth: 1, borderColor: '#3A2A2A' },
  cancelText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});
