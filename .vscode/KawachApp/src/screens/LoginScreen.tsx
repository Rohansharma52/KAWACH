import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, KeyboardAvoidingView, Platform,
} from 'react-native';
import { colors } from '../theme/colors';
import { useAppStore } from '../store/useAppStore';

export default function LoginScreen({ navigation }: any) {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const { setLoggedIn, setPhone: savePhone } = useAppStore();

  const sendOtp = () => {
    if (phone.length === 10) setOtpSent(true);
  };

  const verifyOtp = () => {
    // In production: verify with Firebase/Twilio
    if (otp.length === 6) {
      savePhone(phone);
      setLoggedIn(true);
      navigation.replace('ProfileSetup');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>Welcome to{'\n'}KAWACH 🛡️</Text>
      <Text style={styles.sub}>Login to activate your safety shield</Text>

      <View style={styles.card}>
        {!otpSent ? (
          <>
            <Text style={styles.label}>Mobile Number</Text>
            <View style={styles.inputRow}>
              <Text style={styles.flag}>🇮🇳 +91</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter 10-digit number"
                placeholderTextColor={colors.textMuted}
                keyboardType="phone-pad"
                maxLength={10}
                value={phone}
                onChangeText={setPhone}
              />
            </View>
            <TouchableOpacity
              style={[styles.btn, phone.length !== 10 && styles.btnDisabled]}
              onPress={sendOtp}
              disabled={phone.length !== 10}
            >
              <Text style={styles.btnText}>Send OTP</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.label}>Enter OTP sent to +91 {phone}</Text>
            <TextInput
              style={[styles.input, styles.otpInput]}
              placeholder="6-digit OTP"
              placeholderTextColor={colors.textMuted}
              keyboardType="number-pad"
              maxLength={6}
              value={otp}
              onChangeText={setOtp}
            />
            <TouchableOpacity
              style={[styles.btn, otp.length !== 6 && styles.btnDisabled]}
              onPress={verifyOtp}
              disabled={otp.length !== 6}
            >
              <Text style={styles.btnText}>Verify & Continue</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setOtpSent(false)}>
              <Text style={styles.changeNum}>Change number</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <View style={styles.dividerRow}>
        <View style={styles.divider} />
        <Text style={styles.orText}>or</Text>
        <View style={styles.divider} />
      </View>

      <TouchableOpacity style={styles.googleBtn}>
        <Text style={styles.googleText}>🔵  Continue with Google</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24, justifyContent: 'center' },
  title: { fontSize: 32, fontWeight: '900', color: colors.text, marginBottom: 8 },
  sub: { fontSize: 14, color: colors.textSecondary, marginBottom: 36 },
  card: { backgroundColor: colors.card, borderRadius: 20, padding: 24, marginBottom: 24 },
  label: { color: colors.textSecondary, fontSize: 13, marginBottom: 12 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 12, paddingHorizontal: 14, marginBottom: 20 },
  flag: { color: colors.text, fontSize: 15, marginRight: 8 },
  input: { flex: 1, color: colors.text, fontSize: 16, paddingVertical: 14 },
  otpInput: { backgroundColor: colors.surface, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 14, marginBottom: 20, fontSize: 22, letterSpacing: 8, textAlign: 'center' },
  btn: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 15, alignItems: 'center' },
  btnDisabled: { opacity: 0.4 },
  btnText: { color: colors.background, fontWeight: '800', fontSize: 15 },
  changeNum: { color: colors.primary, textAlign: 'center', marginTop: 14, fontSize: 13 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  divider: { flex: 1, height: 1, backgroundColor: colors.border },
  orText: { color: colors.textSecondary, marginHorizontal: 12, fontSize: 13 },
  googleBtn: { backgroundColor: colors.card, borderRadius: 12, paddingVertical: 15, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  googleText: { color: colors.text, fontSize: 15, fontWeight: '600' },
});
