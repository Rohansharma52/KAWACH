import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share, PermissionsAndroid, Platform, Animated } from 'react-native';
import Geolocation from '@react-native-community/geolocation';

export default function LiveTrackScreen() {
  const [tracking, setTracking] = useState(false);
  const [coords, setCoords] = useState<{ lat: string; lng: string } | null>(null);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [watchId, setWatchId] = useState<number | null>(null);
  const pulse = new Animated.Value(1);

  useEffect(() => {
    if (tracking) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { toValue: 1.3, duration: 800, useNativeDriver: true }),
          Animated.timing(pulse, { toValue: 1, duration: 800, useNativeDriver: true }),
        ])
      ).start();
    }
    return () => { if (watchId !== null) Geolocation.clearWatch(watchId); };
  }, [tracking]);

  const startTracking = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) return;
    }
    setTracking(true);
    const id = Geolocation.watchPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude.toFixed(6), lng: pos.coords.longitude.toFixed(6) });
        setAccuracy(Math.round(pos.coords.accuracy));
      },
      () => {},
      { enableHighAccuracy: true, distanceFilter: 5 }
    );
    setWatchId(id);
  };

  const stopTracking = () => {
    if (watchId !== null) Geolocation.clearWatch(watchId);
    setTracking(false);
    setCoords(null);
  };

  const shareLocation = async () => {
    if (!coords) return;
    await Share.share({
      message: `🚨 KAWACH Live Location\nhttps://maps.google.com/?q=${coords.lat},${coords.lng}\n\nI am sharing my live location for safety.`,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Live Location 📍</Text>
      <Text style={styles.sub}>Real-time GPS tracking & sharing</Text>

      {/* Map Visual */}
      <View style={styles.mapBox}>
        {tracking && coords ? (
          <>
            <Animated.View style={[styles.mapPulse, { transform: [{ scale: pulse }] }]} />
            <Text style={styles.mapPin}>📍</Text>
            <Text style={styles.coordText}>{coords.lat}, {coords.lng}</Text>
            {accuracy && <Text style={styles.accuracyText}>Accuracy: ±{accuracy}m</Text>}
          </>
        ) : (
          <>
            <Text style={styles.mapIcon}>🗺️</Text>
            <Text style={styles.mapPlaceholder}>Start tracking to see your location</Text>
          </>
        )}
        {tracking && <View style={styles.liveBadge}><View style={styles.liveDot} /><Text style={styles.liveText}>LIVE</Text></View>}
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { icon: '🛰️', label: 'GPS', value: tracking ? 'Active' : 'Off', active: tracking },
          { icon: '🔄', label: 'Update', value: 'Every 5m' },
          { icon: '🎯', label: 'Accuracy', value: accuracy ? `±${accuracy}m` : '--' },
        ].map((s) => (
          <View key={s.label} style={styles.statCard}>
            <Text style={styles.statIcon}>{s.icon}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
            <Text style={[styles.statValue, s.active && { color: '#00FF88' }]}>{s.value}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.trackBtn, tracking && styles.trackBtnStop]}
        onPress={tracking ? stopTracking : startTracking}
      >
        <Text style={styles.trackBtnText}>{tracking ? '⏹  Stop Tracking' : '▶  Start Tracking'}</Text>
      </TouchableOpacity>

      {tracking && coords && (
        <TouchableOpacity style={styles.shareBtn} onPress={shareLocation}>
          <Text style={styles.shareBtnText}>📤  Share Live Location</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F', padding: 24, paddingTop: 56 },
  title: { fontSize: 26, fontWeight: '900', color: '#FFFFFF', marginBottom: 4 },
  sub: { fontSize: 13, color: '#8A8A9A', marginBottom: 24 },
  mapBox: { backgroundColor: '#12121A', borderRadius: 24, height: 220, alignItems: 'center', justifyContent: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#1E1E2E', overflow: 'hidden', position: 'relative' },
  mapPulse: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: '#00D4FF15' },
  mapPin: { fontSize: 40, marginBottom: 8 },
  coordText: { color: '#00D4FF', fontSize: 13, fontWeight: '600' },
  accuracyText: { color: '#8A8A9A', fontSize: 11, marginTop: 4 },
  mapIcon: { fontSize: 48, marginBottom: 12 },
  mapPlaceholder: { color: '#4A4A5A', fontSize: 13 },
  liveBadge: { position: 'absolute', top: 14, right: 14, flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#00FF8822', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 50, borderWidth: 1, borderColor: '#00FF8844' },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#00FF88' },
  liveText: { color: '#00FF88', fontSize: 11, fontWeight: '800' },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  statCard: { flex: 1, backgroundColor: '#12121A', borderRadius: 16, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#1E1E2E' },
  statIcon: { fontSize: 22, marginBottom: 6 },
  statLabel: { color: '#4A4A5A', fontSize: 10, marginBottom: 4, fontWeight: '600' },
  statValue: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  trackBtn: { backgroundColor: '#00D4FF', borderRadius: 16, paddingVertical: 18, alignItems: 'center', marginBottom: 12 },
  trackBtnStop: { backgroundColor: '#FF2D55' },
  trackBtnText: { color: '#0A0A0F', fontWeight: '900', fontSize: 16 },
  shareBtn: { backgroundColor: '#12121A', borderRadius: 16, paddingVertical: 16, alignItems: 'center', borderWidth: 1, borderColor: '#00D4FF44' },
  shareBtnText: { color: '#00D4FF', fontWeight: '700', fontSize: 15 },
});
