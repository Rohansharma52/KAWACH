import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView, TextInput } from 'react-native';
import { colors } from '../theme/colors';
import { useAppStore } from '../store/useAppStore';

export default function SettingsScreen({ navigation }: any) {
  const {
    userName, emergencyContacts, sosMessage, setSosMessage,
    shakeSOSEnabled, setShakeSOS,
    voiceSOSEnabled, setVoiceSOS,
    voiceKeyword, setVoiceKeyword,
  } = useAppStore();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Settings ⚙️</Text>

      {/* Profile */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>PROFILE</Text>
        <View style={styles.card}>
          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{userName?.[0]?.toUpperCase() || '?'}</Text>
            </View>
            <View>
              <Text style={styles.profileName}>{userName || 'User'}</Text>
              <TouchableOpacity onPress={() => navigation.navigate('ProfileSetup')}>
                <Text style={styles.editProfile}>Edit Profile →</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Emergency Contacts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>EMERGENCY CONTACTS</Text>
        <View style={styles.card}>
          {emergencyContacts.length > 0 ? (
            emergencyContacts.map((c) => (
              <View key={c.id} style={styles.contactRow}>
                <Text style={styles.contactName}>{c.name}</Text>
                <Text style={styles.contactPhone}>{c.phone}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.noContacts}>No contacts added</Text>
          )}
          <TouchableOpacity style={styles.manageBtn} onPress={() => navigation.navigate('ProfileSetup')}>
            <Text style={styles.manageBtnText}>Manage Contacts</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* SOS Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>SOS SETTINGS</Text>
        <View style={styles.card}>
          <View style={styles.toggleRow}>
            <View>
              <Text style={styles.toggleLabel}>📳 Shake to SOS</Text>
              <Text style={styles.toggleSub}>Shake phone to trigger SOS</Text>
            </View>
            <Switch
              value={shakeSOSEnabled}
              onValueChange={setShakeSOS}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#fff"
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.toggleRow}>
            <View>
              <Text style={styles.toggleLabel}>🎙️ Voice SOS</Text>
              <Text style={styles.toggleSub}>Say keyword to trigger SOS</Text>
            </View>
            <Switch
              value={voiceSOSEnabled}
              onValueChange={setVoiceSOS}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#fff"
            />
          </View>
          {voiceSOSEnabled && (
            <>
              <View style={styles.divider} />
              <Text style={styles.inputLabel}>Voice Keyword</Text>
              <TextInput
                style={styles.input}
                value={voiceKeyword}
                onChangeText={setVoiceKeyword}
                placeholder="e.g. help, bachao"
                placeholderTextColor={colors.textMuted}
              />
            </>
          )}
        </View>
      </View>

      {/* SOS Message */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>SOS MESSAGE</Text>
        <View style={styles.card}>
          <TextInput
            style={[styles.input, styles.messageInput]}
            value={sosMessage}
            onChangeText={setSosMessage}
            multiline
            numberOfLines={3}
            placeholderTextColor={colors.textMuted}
          />
        </View>
      </View>

      {/* Premium */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.premiumCard}>
          <Text style={styles.premiumIcon}>👑</Text>
          <View style={styles.premiumText}>
            <Text style={styles.premiumTitle}>Upgrade to Premium</Text>
            <Text style={styles.premiumSub}>Cloud recording • AI alerts • Unlimited contacts</Text>
          </View>
          <Text style={styles.premiumPrice}>₹99/mo</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingTop: 56, paddingHorizontal: 24 },
  back: { marginBottom: 24 },
  backText: { color: colors.primary, fontSize: 15 },
  title: { fontSize: 28, fontWeight: '900', color: colors.text, marginBottom: 28 },
  section: { marginBottom: 24 },
  sectionTitle: { color: colors.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 2, marginBottom: 10 },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 16 },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.background, fontWeight: '900', fontSize: 20 },
  profileName: { color: colors.text, fontWeight: '700', fontSize: 16, marginBottom: 4 },
  editProfile: { color: colors.primary, fontSize: 13 },
  contactRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  contactName: { color: colors.text, fontWeight: '600' },
  contactPhone: { color: colors.textSecondary, fontSize: 13 },
  noContacts: { color: colors.textMuted, fontSize: 13, marginBottom: 12 },
  manageBtn: { marginTop: 12, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: colors.primary, borderRadius: 10 },
  manageBtnText: { color: colors.primary, fontWeight: '700', fontSize: 13 },
  toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
  toggleLabel: { color: colors.text, fontWeight: '600', fontSize: 15, marginBottom: 2 },
  toggleSub: { color: colors.textSecondary, fontSize: 12 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 14 },
  inputLabel: { color: colors.textSecondary, fontSize: 13, marginBottom: 8 },
  input: { backgroundColor: colors.surface, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, color: colors.text, fontSize: 14 },
  messageInput: { minHeight: 80, textAlignVertical: 'top' },
  premiumCard: { backgroundColor: '#1A1200', borderRadius: 16, padding: 18, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.warning },
  premiumIcon: { fontSize: 28, marginRight: 14 },
  premiumText: { flex: 1 },
  premiumTitle: { color: colors.warning, fontWeight: '800', fontSize: 15, marginBottom: 4 },
  premiumSub: { color: colors.textSecondary, fontSize: 12 },
  premiumPrice: { color: colors.warning, fontWeight: '900', fontSize: 16 },
});
