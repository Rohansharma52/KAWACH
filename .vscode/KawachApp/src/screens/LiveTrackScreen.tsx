import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share } from 'react-native';
import { colors } from '../theme/colors';

export default function LiveTrackScreen({ navigation }: any) {
  const [tracking, setTracking] = useState(false);
  const [coords] = useState({ lat: '28.6139', lng: '77.2090' }); // Delhi default

  const shareLocation = async () => {
    await Share.share({
      message: `🚨 KAWACH Live Location\nhttps://maps.google.com/?q=${coords.lat},${coords.lng}\n\nTracking is active. Stay safe.`,
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Live Location 📍</Text>
      <Text style={styles.sub}>Share your real-time location with trusted contacts</Text>

      {/* Map placeholder */}
      <View style={styles.mapBox}>
        <Text style={styles.mapIcon}>🗺️</Text>
        <Text style={styles.mapText}>
          {tracking ? `📍 ${coords.lat}, ${coords.lng}` : 'Start tracking to see your location'}
        </Text>
        {tracking && <View style={styles.activeDot} />}
      </View>

      <View style={styles.infoRow}>
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>🛰️</Text>
          <Text style={styles.infoLabel}>GPS</Text>
          <Text style={[styles.infoValue, tracking && { color: colors.success }]}>
            {tracking ? 'Active' : 'Off'}
          </Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>🔄</Text>
          <Text style={styles.infoLabel}>Update</Text>
          <Text style={styles.infoValue}>Every 10s</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>👁️</Text>
          <Text style={styles.infoLabel}>Viewers</Text>
          <Text style={styles.infoValue}>0</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.trackBtn, tracking && styles.trackBtnActive]}
        onPress={() => setTracking(!tracking)}
      >
        <Text style={styles.trackBtnText}>
          {tracking ? '⏹ Stop Tracking' : '▶ Start Tracking'}
        </Text>
      </TouchableOpacity>

      {tracking && (
        <TouchableOpacity style={styles.shareBtn} onPress={shareLocation}>
          <Text style={styles.shareBtnText}>📤 Share Live Link</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24, paddingTop: 56 },
  back: { marginBottom: 24 },
  backText: { color: colors.primary, fontSize: 15 },
  title: { fontSize: 28, fontWeight: '900', color: colors.text, marginBottom: 8 },
  sub: { fontSize: 14, color: colors.textSecondary, marginBottom: 24 },
  mapBox: { backgroundColor: colors.card, borderRadius: 20, height: 200, alignItems: 'center', justifyContent: 'center', marginBottom: 24, borderWidth: 1, borderColor: colors.border, position: 'relative' },
  mapIcon: { fontSize: 48, marginBottom: 12 },
  mapText: { color: colors.textSecondary, fontSize: 13 },
  activeDot: { position: 'absolute', top: 16, right: 16, width: 10, height: 10, borderRadius: 5, backgroundColor: colors.success },
  infoRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  infoCard: { flex: 1, backgroundColor: colors.card, borderRadius: 14, padding: 14, alignItems: 'center' },
  infoIcon: { fontSize: 22, marginBottom: 6 },
  infoLabel: { color: colors.textMuted, fontSize: 11, marginBottom: 4 },
  infoValue: { color: colors.text, fontWeight: '700', fontSize: 13 },
  trackBtn: { backgroundColor: colors.primary, borderRadius: 16, paddingVertical: 18, alignItems: 'center', marginBottom: 12 },
  trackBtnActive: { backgroundColor: colors.danger },
  trackBtnText: { color: colors.background, fontWeight: '900', fontSize: 16 },
  shareBtn: { backgroundColor: colors.card, borderRadius: 16, paddingVertical: 16, alignItems: 'center', borderWidth: 1, borderColor: colors.primary },
  shareBtnText: { color: colors.primary, fontWeight: '700', fontSize: 15 },
});
