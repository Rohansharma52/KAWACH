import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView, TextInput, Alert } from 'react-native';
import { useAppStore } from '../store/useAppStore';

export default function SettingsScreen({ navigation }: any) {
  const {
    userName, phone, emergencyContacts,
    sosMessage, setSosMessage,
    shakeSOSEnabled, setShakeSOS,
    voiceSOSEnabled, setVoiceSOS,
    voiceKeyword, setVoiceKeyword,
    setLoggedIn, setProfileDone, setOnboarded,
  } = useAppStore();

  const logout = () => {
    Alert.alert('Logout', 'Are you sure?', [
      { text: 'Cancel' },
      { text: 'Logout', style: 'destructive', onPress: () => { setLoggedIn(false); setProfileDone(false); setOnboarded(false); navigation.replace('Splash'); } },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Settings ⚙️</Text>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{(userName?.[0] || 'U').toUpperCase()}</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{userName || 'User'}</Text>
          <Text style={styles.profilePhone}>+91 {phone || '—'}</Text>
        </View>
        <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('ProfileSetup')}>
          <Text style={styles.editBtnText}>Edit</Text>
        </TouchableOpacity>
      </View>

      {/* Emergency Contacts */}
      <Text style={styles.sectionLabel}>EMERGENCY CONTACTS</Text>
      <View style={styles.card}>
        {emergencyContacts.length > 0 ? emergencyContacts.map((c, i) => (
          <View key={c.id} style={[styles.contactRow, i < emergencyContacts.length - 1 && styles.contactBorder]}>
            <View style={styles.contactAvatar}><Text style={styles.contactAvatarText}>{c.name[0]}</Text></View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{c.name}</Text>
              <Text style={styles.contactPhone}>{c.phone}</Text>
            </View>
            <Text style={styles.contactCheck}>✅</Text>
          </View>
        )) : <Text style={styles.noContacts}>No contacts added</Text>}
        <TouchableOpacity style={styles.addContactBtn} onPress={() => navigation.navigate('ProfileSetup')}>
          <Text style={styles.addContactText}>+ Manage Contacts</Text>
        </TouchableOpacity>
      </View>

      {/* SOS Triggers */}
      <Text style={styles.sectionLabel}>SOS TRIGGERS</Text>
      <View style={styles.card}>
        <View style={styles.toggleRow}>
          <View style={styles.toggleLeft}>
            <Text style={styles.toggleIcon}>📳</Text>
            <View>
              <Text style={styles.toggleTitle}>Shake to SOS</Text>
              <Text style={styles.toggleSub}>Shake phone to trigger alert</Text>
            </View>
          </View>
          <Switch value={shakeSOSEnabled} onValueChange={setShakeSOS} trackColor={{ false: '#1E1E2E', true: '#00D4FF' }} thumbColor="#fff" />
        </View>
        <View style={styles.divider} />
        <View style={styles.toggleRow}>
          <View style={styles.toggleLeft}>
            <Text style={styles.toggleIcon}>🎙️</Text>
            <View>
              <Text style={styles.toggleTitle}>Voice SOS</Text>
              <Text style={styles.toggleSub}>Say keyword to trigger</Text>
            </View>
          </View>
          <Switch value={voiceSOSEnabled} onValueChange={setVoiceSOS} trackColor={{ false: '#1E1E2E', true: '#00D4FF' }} thumbColor="#fff" />
        </View>
        {voiceSOSEnabled && (
          <>
            <View style={styles.divider} />
            <Text style={styles.inputLabel}>Voice Keyword</Text>
            <TextInput style={styles.input} value={voiceKeyword} onChangeText={setVoiceKeyword} placeholder="e.g. help, bachao" placeholderTextColor="#3A3A4A" />
          </>
        )}
      </View>

      {/* SOS Message */}
      <Text style={styles.sectionLabel}>SOS MESSAGE</Text>
      <View style={styles.card}>
        <TextInput
          style={[styles.input, styles.messageInput]}
          value={sosMessage}
          onChangeText={setSosMessage}
          multiline
          numberOfLines={3}
          placeholderTextColor="#3A3A4A"
        />
      </View>

      {/* Premium */}
      <TouchableOpacity style={styles.premiumCard}>
        <Text style={styles.premiumIcon}>👑</Text>
        <View style={styles.premiumInfo}>
          <Text style={styles.premiumTitle}>Upgrade to Premium</Text>
          <Text style={styles.premiumSub}>Cloud backup • AI alerts • Unlimited contacts</Text>
        </View>
        <Text style={styles.premiumPrice}>₹99/mo</Text>
      </TouchableOpacity>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F', paddingTop: 56, paddingHorizontal: 24 },
  title: { fontSize: 26, fontWeight: '900', color: '#FFFFFF', marginBottom: 24 },
  profileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#12121A', borderRadius: 20, padding: 18, marginBottom: 24, borderWidth: 1, borderColor: '#1E1E2E' },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#00D4FF22', borderWidth: 2, borderColor: '#00D4FF', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  avatarText: { color: '#00D4FF', fontWeight: '900', fontSize: 22 },
  profileInfo: { flex: 1 },
  profileName: { color: '#FFFFFF', fontWeight: '800', fontSize: 17, marginBottom: 3 },
  profilePhone: { color: '#8A8A9A', fontSize: 13 },
  editBtn: { backgroundColor: '#00D4FF22', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 50, borderWidth: 1, borderColor: '#00D4FF44' },
  editBtnText: { color: '#00D4FF', fontWeight: '700', fontSize: 13 },
  sectionLabel: { color: '#3A3A4A', fontSize: 11, fontWeight: '700', letterSpacing: 2, marginBottom: 10 },
  card: { backgroundColor: '#12121A', borderRadius: 18, padding: 18, marginBottom: 24, borderWidth: 1, borderColor: '#1E1E2E' },
  contactRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  contactBorder: { borderBottomWidth: 1, borderBottomColor: '#1E1E2E' },
  contactAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#1E1E2E', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  contactAvatarText: { color: '#00D4FF', fontWeight: '700' },
  contactInfo: { flex: 1 },
  contactName: { color: '#FFFFFF', fontWeight: '600', fontSize: 14 },
  contactPhone: { color: '#8A8A9A', fontSize: 12 },
  contactCheck: { fontSize: 16 },
  noContacts: { color: '#4A4A5A', fontSize: 13, marginBottom: 12 },
  addContactBtn: { marginTop: 12, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: '#00D4FF44', borderRadius: 10 },
  addContactText: { color: '#00D4FF', fontWeight: '700', fontSize: 13 },
  toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
  toggleLeft: { flexDirection: 'row', alignItems: 'center', gap: 14, flex: 1 },
  toggleIcon: { fontSize: 24 },
  toggleTitle: { color: '#FFFFFF', fontWeight: '600', fontSize: 15, marginBottom: 2 },
  toggleSub: { color: '#8A8A9A', fontSize: 12 },
  divider: { height: 1, backgroundColor: '#1E1E2E', marginVertical: 14 },
  inputLabel: { color: '#8A8A9A', fontSize: 12, marginBottom: 8 },
  input: { backgroundColor: '#0A0A0F', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, color: '#FFFFFF', fontSize: 14, borderWidth: 1, borderColor: '#1E1E2E' },
  messageInput: { minHeight: 80, textAlignVertical: 'top' },
  premiumCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1A1200', borderRadius: 18, padding: 18, marginBottom: 16, borderWidth: 1, borderColor: '#FFB80044' },
  premiumIcon: { fontSize: 28, marginRight: 14 },
  premiumInfo: { flex: 1 },
  premiumTitle: { color: '#FFB800', fontWeight: '800', fontSize: 15, marginBottom: 3 },
  premiumSub: { color: '#8A8A9A', fontSize: 12 },
  premiumPrice: { color: '#FFB800', fontWeight: '900', fontSize: 16 },
  logoutBtn: { backgroundColor: '#FF2D5515', borderRadius: 14, paddingVertical: 16, alignItems: 'center', borderWidth: 1, borderColor: '#FF2D5544' },
  logoutText: { color: '#FF2D55', fontWeight: '700', fontSize: 15 },
});
