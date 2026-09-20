import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';

const MOCK = [
  { id: '1', type: 'video', name: 'SOS_Recording_Apr02.mp4', size: '14.2 MB', date: 'Today, 2:33 AM', icon: '🎥' },
  { id: '2', type: 'audio', name: 'Voice_Evidence_Apr01.m4a', size: '3.8 MB', date: 'Yesterday', icon: '🎙️' },
  { id: '3', type: 'location', name: 'Location_Log_Mar31.json', size: '0.2 MB', date: 'Mar 31', icon: '📍' },
  { id: '4', type: 'video', name: 'SOS_Recording_Mar30.mp4', size: '9.1 MB', date: 'Mar 30', icon: '🎥' },
];

const TABS = ['All', 'Video', 'Audio', 'Location'];

export default function ProofLockerScreen() {
  const [tab, setTab] = useState('All');

  const filtered = tab === 'All' ? MOCK : MOCK.filter(f => f.type === tab.toLowerCase());

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Proof Locker 🔒</Text>
      <Text style={styles.sub}>Encrypted evidence storage</Text>

      {/* Storage Bar */}
      <View style={styles.storageCard}>
        <View style={styles.storageTop}>
          <Text style={styles.storageLabel}>Cloud Storage</Text>
          <Text style={styles.storageUsed}>27.3 MB / 1 GB</Text>
        </View>
        <View style={styles.storageBg}>
          <View style={[styles.storageFill, { width: '3%' }]} />
        </View>
        <View style={styles.storageIcons}>
          <Text style={styles.storageIconText}>🎥 Video  🎙️ Audio  📍 Location</Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {TABS.map(t => (
          <TouchableOpacity key={t} style={[styles.tab, tab === t && styles.tabActive]} onPress={() => setTab(t)}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🗂️</Text>
          <Text style={styles.emptyText}>No files yet</Text>
          <Text style={styles.emptySub}>SOS recordings appear here automatically</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={i => i.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.fileCard}
              onPress={() => Alert.alert(item.name, `Size: ${item.size}\nDate: ${item.date}`)}
            >
              <View style={styles.fileIconWrap}>
                <Text style={styles.fileIcon}>{item.icon}</Text>
              </View>
              <View style={styles.fileInfo}>
                <Text style={styles.fileName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.fileMeta}>{item.size} • {item.date}</Text>
              </View>
              <TouchableOpacity style={styles.fileMenu}>
                <Text style={styles.fileMenuText}>⋯</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F', padding: 24, paddingTop: 56 },
  title: { fontSize: 26, fontWeight: '900', color: '#FFFFFF', marginBottom: 4 },
  sub: { fontSize: 13, color: '#8A8A9A', marginBottom: 20 },
  storageCard: { backgroundColor: '#12121A', borderRadius: 18, padding: 18, marginBottom: 20, borderWidth: 1, borderColor: '#1E1E2E' },
  storageTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  storageLabel: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  storageUsed: { color: '#8A8A9A', fontSize: 13 },
  storageBg: { height: 6, backgroundColor: '#1E1E2E', borderRadius: 3, marginBottom: 10 },
  storageFill: { height: 6, backgroundColor: '#00D4FF', borderRadius: 3 },
  storageIcons: {},
  storageIconText: { color: '#4A4A5A', fontSize: 12 },
  tabRow: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  tab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 50, backgroundColor: '#12121A', borderWidth: 1, borderColor: '#1E1E2E' },
  tabActive: { borderColor: '#00D4FF', backgroundColor: '#00D4FF15' },
  tabText: { color: '#4A4A5A', fontSize: 13, fontWeight: '600' },
  tabTextActive: { color: '#00D4FF' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyIcon: { fontSize: 56, marginBottom: 16 },
  emptyText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700', marginBottom: 8 },
  emptySub: { color: '#8A8A9A', fontSize: 14, textAlign: 'center' },
  fileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#12121A', borderRadius: 16, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: '#1E1E2E' },
  fileIconWrap: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#1E1E2E', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  fileIcon: { fontSize: 24 },
  fileInfo: { flex: 1 },
  fileName: { color: '#FFFFFF', fontWeight: '600', fontSize: 14, marginBottom: 4 },
  fileMeta: { color: '#4A4A5A', fontSize: 12 },
  fileMenu: { padding: 8 },
  fileMenuText: { color: '#4A4A5A', fontSize: 20 },
});
