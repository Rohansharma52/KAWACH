import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors } from '../theme/colors';

export default function SplashScreen({ navigation }: any) {
  const scale = useRef(new Animated.Value(0.5)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
      ]),
      Animated.timing(taglineOpacity, { toValue: 1, duration: 600, delay: 200, useNativeDriver: true }),
    ]).start();

    const t = setTimeout(() => navigation.replace('Onboarding'), 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.center, { transform: [{ scale }], opacity }]}>
        <View style={styles.glowCircle} />
        <Text style={styles.icon}>🛡️</Text>
        <Text style={styles.appName}>KAWACH</Text>
        <Text style={styles.brand}>by NIRBHAYX</Text>
      </Animated.View>
      <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
        Your Safety, Your Power
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
  center: { alignItems: 'center' },
  glowCircle: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: colors.primaryGlow,
    top: -30,
  },
  icon: { fontSize: 80 },
  appName: { fontSize: 44, fontWeight: '900', color: colors.primary, letterSpacing: 10, marginTop: 10 },
  brand: { fontSize: 12, color: colors.textSecondary, letterSpacing: 5, marginTop: 6 },
  tagline: { position: 'absolute', bottom: 90, fontSize: 15, color: colors.textSecondary, letterSpacing: 1.5 },
});
