import React, { useRef, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Dimensions, Animated,
} from 'react-native';
import { colors } from '../theme/colors';
import { useAppStore } from '../store/useAppStore';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    icon: '🌍',
    title: 'Stay Safe Anywhere',
    desc: 'KAWACH watches over you 24/7 — at home, on the road, or anywhere in between.',
  },
  {
    id: '2',
    icon: '🚨',
    title: 'Instant SOS Help',
    desc: 'One tap sends your location to emergency contacts and triggers an instant alert.',
  },
  {
    id: '3',
    icon: '🧠',
    title: 'Smart AI Protection',
    desc: 'AI detects danger zones, suspicious sounds, and unusual movement to keep you safe.',
  },
];

export default function OnboardingScreen({ navigation }: any) {
  const [current, setCurrent] = useState(0);
  const flatRef = useRef<FlatList>(null);
  const setOnboarded = useAppStore((s) => s.setOnboarded);

  const goNext = () => {
    if (current < slides.length - 1) {
      flatRef.current?.scrollToIndex({ index: current + 1 });
      setCurrent(current + 1);
    } else {
      finish();
    }
  };

  const finish = () => {
    setOnboarded(true);
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skip} onPress={finish}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <FlatList
        ref={flatRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(i) => i.id}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrent(idx);
        }}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Text style={styles.slideIcon}>{item.icon}</Text>
            <Text style={styles.slideTitle}>{item.title}</Text>
            <Text style={styles.slideDesc}>{item.desc}</Text>
          </View>
        )}
      />

      {/* Dots */}
      <View style={styles.dots}>
        {slides.map((_, i) => (
          <View key={i} style={[styles.dot, i === current && styles.dotActive]} />
        ))}
      </View>

      <TouchableOpacity style={styles.btn} onPress={goNext}>
        <Text style={styles.btnText}>
          {current === slides.length - 1 ? 'Get Started' : 'Next'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, alignItems: 'center' },
  skip: { position: 'absolute', top: 56, right: 24, zIndex: 10 },
  skipText: { color: colors.textSecondary, fontSize: 14 },
  slide: { width, flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  slideIcon: { fontSize: 90, marginBottom: 32 },
  slideTitle: { fontSize: 28, fontWeight: '800', color: colors.text, textAlign: 'center', marginBottom: 16 },
  slideDesc: { fontSize: 16, color: colors.textSecondary, textAlign: 'center', lineHeight: 26 },
  dots: { flexDirection: 'row', marginBottom: 32 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.textMuted, marginHorizontal: 4 },
  dotActive: { width: 24, backgroundColor: colors.primary },
  btn: {
    marginBottom: 60,
    backgroundColor: colors.primary,
    paddingHorizontal: 60,
    paddingVertical: 16,
    borderRadius: 50,
  },
  btnText: { color: colors.background, fontWeight: '800', fontSize: 16 },
});
