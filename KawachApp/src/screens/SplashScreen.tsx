import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Image, Easing } from 'react-native';

export default function SplashScreen({ navigation }: any) {
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.85)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textY = useRef(new Animated.Value(20)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const brandOpacity = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoOpacity, { toValue: 1, duration: 700, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(logoScale, { toValue: 1, duration: 700, easing: Easing.out(Easing.back(1.1)), useNativeDriver: true }),
      ]),
      Animated.delay(150),
      Animated.parallel([
        Animated.timing(textOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(textY, { toValue: 0, duration: 500, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.delay(100),
      Animated.timing(taglineOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(brandOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { toValue: 1.03, duration: 1400, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
          Animated.timing(pulse, { toValue: 1, duration: 1400, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        ])
      ).start();
    });

    const t = setTimeout(() => navigation.replace('Onboarding'), 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoWrap, {
        opacity: logoOpacity,
        transform: [{ scale: Animated.multiply(logoScale, pulse) }],
      }]}>
        <Image
          source={require('../assets/kawach_logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>

      <Animated.Text style={[styles.appName, { opacity: textOpacity, transform: [{ translateY: textY }] }]}>
        KAWACH
      </Animated.Text>

      <Animated.View style={[styles.divider, { opacity: taglineOpacity }]} />

      <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
        Your Safety, Your Power
      </Animated.Text>

      <Animated.Text style={[styles.brand, { opacity: brandOpacity }]}>
        by NIRBHAYX
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F', alignItems: 'center', justifyContent: 'center' },
  logoWrap: { marginBottom: 28 },
  logo: { width: 200, height: 200 },
  appName: { fontSize: 42, fontWeight: '900', color: '#C8960C', letterSpacing: 14, marginBottom: 16 },
  divider: { width: 40, height: 1.5, backgroundColor: '#C8960C66', marginBottom: 14 },
  tagline: { fontSize: 13, color: '#6A6A7A', letterSpacing: 2 },
  brand: { position: 'absolute', bottom: 48, fontSize: 10, color: '#3A3A4A', letterSpacing: 5 },
});
