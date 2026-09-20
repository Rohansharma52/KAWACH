import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, ScrollView, Alert,
} from 'react-native';
import { colors } from '../theme/colors';
import { useAppStore, EmergencyContact } from '../store/useAppStore';

const STEPS = ['Personal Info', 'Emergency Contacts', 'Permissions'];

export default function ProfileSetupScreen({ navigation }: any) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [contacts, setContacts] = useState<EmergencyContact[]>([
    { id: '1', name: '', phone: '' },
  ]);
  const { setUserName, setGender: saveGender, setEmergencyContacts, setProfileDone } = useAppStore();

  const addContact = () => {
    if (contacts.length < 5) {
      setContacts([...contacts, { id: Date.now().toString(), name: '', phone: '' }]);
    }
  };

  const updateContact = (id: string, field: 'name' | 'phone', value: string) => {
    setContacts(contacts.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };

  const removeContact = (id: string) => {
    if (contacts.length > 1) setContacts(contacts.filter((c) => c.id !== id));
  };

  const next = () => {
    if (step === 0 && !name.trim()) return Alert.alert('Enter your name');
    if (step < STEPS.length - 1) setStep(step + 1);
    else finish();
  };

  const finish = () => {
    setUserName(name);
    saveGender(gender);
    setEmergencyContacts(contacts.filter((c) => c.name && c.phone));
    setProfileDone(true);
    navigation.replace('Main');
  };

  return (
    <View style={styles.container}>
      {/* Progress bar */}
      <View style={styles.progressRow}>
        {STEPS.map((s, i) => (
          <View key={i} style={styles.progressItem}>
            <View style={[styles.progressDot, i <= step && styles.progressDotActive]}>
              <Text style={styles.progressNum}>{i + 1}</Text>
            </View>
            <Text style={[styles.progressLabel, i === step && styles.progressLabelActive]}>{s}</Text>
          </View>
        ))}
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {step === 0 && (
          <View>
            <Text style={styles.stepTitle}>Tell us about you</Text>
            <Text style={styles.label}>Your Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Full name"
              placeholderTextColor={colors.textMuted}
              value={name}
              onChangeText={setName}
            />
            <Text style={styles.label}>Gender (optional)</Text>
            <View style={styles.genderRow}>
              {['Female', 'Male', 'Other'].map((g) => (
                <TouchableOpacity
                  key={g}
                  style={[styles.genderBtn, gender === g && styles.genderBtnActive]}
                  onPress={() => setGender(g)}
                >
                  <Text style={[styles.genderText, gender === g && styles.genderTextActive]}>{g}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {step === 1 && (
          <View>
            <Text style={styles.stepTitle}>Emergency Contacts</Text>
            <Text style={styles.stepSub}>Add up to 5 trusted contacts. They'll be alerted in an SOS.</Text>
            {contacts.map((c, i) => (
              <View key={c.id} style={styles.contactCard}>
                <View style={styles.contactHeader}>
                  <Text style={styles.contactNum}>Contact {i + 1}</Text>
                  {contacts.length > 1 && (
                    <TouchableOpacity onPress={() => removeContact(c.id)}>
                      <Text style={styles.removeBtn}>Remove</Text>
                    </TouchableOpacity>
                  )}
                </View>
                <TextInput
                  style={styles.input}
                  placeholder="Name (e.g. Mom)"
                  placeholderTextColor={colors.textMuted}
                  value={c.name}
                  onChangeText={(v) => updateContact(c.id, 'name', v)}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Phone number"
                  placeholderTextColor={colors.textMuted}
                  keyboardType="phone-pad"
                  value={c.phone}
                  onChangeText={(v) => updateContact(c.id, 'phone', v)}
                />
              </View>
            ))}
            {contacts.length < 5 && (
              <TouchableOpacity style={styles.addBtn} onPress={addContact}>
                <Text style={styles.addBtnText}>+ Add Contact</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {step === 2 && (
          <View>
            <Text style={styles.stepTitle}>Allow Permissions</Text>
            <Text style={styles.stepSub}>KAWACH needs these to protect you.</Text>
            {[
              { icon: '📍', title: 'Location', desc: 'To share your live location during SOS' },
              { icon: '🎙️', title: 'Microphone', desc: 'For voice SOS and secret recording' },
              { icon: '📷', title: 'Camera', desc: 'For secret video recording as evidence' },
            ].map((p) => (
              <View key={p.title} style={styles.permCard}>
                <Text style={styles.permIcon}>{p.icon}</Text>
                <View style={styles.permText}>
                  <Text style={styles.permTitle}>{p.title}</Text>
                  <Text style={styles.permDesc}>{p.desc}</Text>
                </View>
              </View>
            ))}
            <Text style={styles.permNote}>
              Tap "Finish Setup" — the app will request each permission when needed.
            </Text>
          </View>
        )}
      </ScrollView>

      <TouchableOpacity style={styles.nextBtn} onPress={next}>
        <Text style={styles.nextBtnText}>
          {step === STEPS.length - 1 ? 'Finish Setup 🚀' : 'Continue →'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingTop: 56 },
  progressRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 32, paddingHorizontal: 24 },
  progressItem: { alignItems: 'center', flex: 1 },
  progressDot: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  progressDotActive: { backgroundColor: colors.primary },
  progressNum: { color: colors.text, fontWeight: '700', fontSize: 13 },
  progressLabel: { color: colors.textMuted, fontSize: 11, textAlign: 'center' },
  progressLabelActive: { color: colors.primary },
  body: { flex: 1, paddingHorizontal: 24 },
  stepTitle: { fontSize: 26, fontWeight: '800', color: colors.text, marginBottom: 8 },
  stepSub: { fontSize: 14, color: colors.textSecondary, marginBottom: 24, lineHeight: 22 },
  label: { color: colors.textSecondary, fontSize: 13, marginBottom: 8, marginTop: 16 },
  input: { backgroundColor: colors.card, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, color: colors.text, fontSize: 15, marginBottom: 4 },
  genderRow: { flexDirection: 'row', gap: 12, marginTop: 4 },
  genderBtn: { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: colors.card, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  genderBtnActive: { borderColor: colors.primary, backgroundColor: colors.primaryDim },
  genderText: { color: colors.textSecondary, fontWeight: '600' },
  genderTextActive: { color: colors.primary },
  contactCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 12 },
  contactHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  contactNum: { color: colors.primary, fontWeight: '700', fontSize: 13 },
  removeBtn: { color: colors.danger, fontSize: 13 },
  addBtn: { borderWidth: 1, borderColor: colors.primary, borderRadius: 12, paddingVertical: 14, alignItems: 'center', borderStyle: 'dashed', marginBottom: 24 },
  addBtnText: { color: colors.primary, fontWeight: '700' },
  permCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 12 },
  permIcon: { fontSize: 28, marginRight: 16 },
  permText: { flex: 1 },
  permTitle: { color: colors.text, fontWeight: '700', fontSize: 15, marginBottom: 4 },
  permDesc: { color: colors.textSecondary, fontSize: 13 },
  permNote: { color: colors.textMuted, fontSize: 12, textAlign: 'center', marginTop: 8, marginBottom: 24 },
  nextBtn: { margin: 24, backgroundColor: colors.primary, borderRadius: 16, paddingVertical: 18, alignItems: 'center' },
  nextBtnText: { color: colors.background, fontWeight: '900', fontSize: 16 },
});
