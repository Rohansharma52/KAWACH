import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { colors } from '../theme/colors';

const mockFiles = [
  { id: '1', type: 'video', name: 'Recording_2024_01_15.mp4', size: '12.4 MB', date: '15 Jan 2024' },
  { id: '2', type: 'audio', name: 'Audio_2024_01_14.m4a', size: '3.2 MB', date: '14 Jan 2024' },
  { id: '3', type: 'location', name: 'Location_Log_2024_01_13.json', size: '0.1 MB', date: '13 Jan 2024' },
];

const typeIcon: Record<string, string> = { video: '🎥', audio: '🎙️', location: '📍' };

export default function ProofLockerScreen({ navigation }: any) {
  const [tab, setTab] = useState<'all' | 'video' | 'audio' | 'location'>('all');

  const filtered = tab === 'all' ? mockFiles : mockFiles.filter((f) => f.type === tab);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Proof Locker 🔒</Text>
      <Text style={styles.sub}>Secure evidence storage — encrypted & cloud backed</Text>

      <View style={styles.tabRow}>
        {(['all', 'video', 'audio', 'location'] as const).map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, tab === t && styles.tabActive]}
            onPress={() => setTab(t)}
          >
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🗂️</Text>
          <Text style={styles.emptyText}>No files yet</Text>
          <Text style={styles.emptySub}>Recordings from SOS events will appear here</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <View style={styles.fileCard}>
              <Text style={styles.fileIcon}>{typeIcon[item.type]}</Text>
              <View style={styles.fileInfo}>
                <Text style={styles.fileName}>{item.name}</Text>
                <Text style={styles.fileMeta}>{item.size} • {item.date}</Text>
              </View>
              <TouchableOpacity style={styles.fileAction}>
                <Text style={styles.fileActionText}>⋯</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      <View style={styles.storageBar}>
        <View style={styles.storageInfo}>
          <Text style={styles.storageText}>Storage used: 15.7 MB</Text>
          <Text style={styles.storageText}>Free: 984.3 MB</Text>
        </View>
        <View style={styles.storageBg}>
          <View style={[styles.storageFill, { width: '2%' }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24, paddingTop: 56 },
  back: { marginBottom: 24 },
  backText: { color: colors.primary, fontSize: 15 },
  title: { fontSize: 28, fontWeight: '900', color: colors.text, marginBottom: 8 },
  sub: { fontSize: 14, color: colors.textSecondary, marginBottom: 24 },
  tabRow: { flexDirection: 'row', gap: 8, marginBottom: 24 },
  tab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 50, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  tabActive: { borderColor: colors.primary, backgroundColor: colors.primaryDim },
  tabText: { color: colors.textSecondary, fontSize: 13, fontWeight: '600' },
  tabTextActive: { color: colors.primary },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyIcon: { fontSize: 56, marginBottom: 16 },
  emptyText: { color: colors.text, fontSize: 18, fontWeight: '700', marginBottom: 8 },
  emptySub: { color: colors.textSecondary, fontSize: 14, textAlign: 'center' },
  fileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: 14, padding: 16, marginBottom: 10 },
  fileIcon: { fontSize: 28, marginRight: 14 },
  fileInfo: { flex: 1 },
  fileName: { color: colors.text, fontWeight: '600', fontSize: 14, marginBottom: 4 },
  fileMeta: { color: colors.textSecondary, fontSize: 12 },
  fileAction: { padding: 8 },
  fileActionText: { color: colors.textSecondary, fontSize: 20 },
  storageBar: { marginTop: 16 },
  storageInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  storageText: { color: colors.textMuted, fontSize: 12 },
  storageBg: { height: 4, backgroundColor: colors.border, borderRadius: 2 },
  storageFill: { height: 4, backgroundColor: colors.primary, borderRadius: 2 },
});
