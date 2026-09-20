import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { colors } from '../theme/colors';

interface Props {
  onConfirm: () => void;
  onCancel: () => void;
}

export default function CountdownOverlay({ onConfirm, onCancel }: Props) {
  const [count, setCount] = useState(3);
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => {
        if (c <= 1) {
          clearInterval(interval);
          onConfirm();
          return 0;
        }
        return c - 1;
      });
    }, 1000);

    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.3, duration: 500, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 500, useNativeDriver: true }),
      ])
    ).start();

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.overlay}>
      <Text style={styles.title}>SOS Activating...</Text>
      <Animated.Text style={[styles.count, { transform: [{ scale }] }]}>{count}</Animated.Text>
      <Text style={styles.sub}>Sending alert to your emergency contacts</Text>
      <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  title: { fontSize: 22, fontWeight: '800', color: colors.danger, marginBottom: 24 },
  count: { fontSize: 100, fontWeight: '900', color: colors.danger },
  sub: { fontSize: 14, color: colors.textSecondary, marginTop: 16, textAlign: 'center', paddingHorizontal: 40 },
  cancelBtn: { marginTop: 48, borderWidth: 1, borderColor: colors.border, borderRadius: 50, paddingHorizontal: 40, paddingVertical: 14 },
  cancelText: { color: colors.text, fontWeight: '700', fontSize: 15 },
});
