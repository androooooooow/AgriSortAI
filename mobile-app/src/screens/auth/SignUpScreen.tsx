import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { User, MapPin, Phone, Lock, ArrowLeft } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useApp } from '../../context/AppContext';
import { AuthStackParamList, PrimaryCropSelection } from '../../types';
import { colors, radius } from '../../theme/colors';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

export const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  const { signUp, t } = useApp();
  const [fullName, setFullName] = useState('Mang Roberto Dela Cruz');
  const [barangay, setBarangay] = useState('Brgy. Salay, Mangaldan, Pangasinan');
  const [primaryCrop, setPrimaryCrop] = useState<PrimaryCropSelection>('Both');
  const [contact, setContact] = useState('0917-482-3319');
  const [password, setPassword] = useState('farmer123');

  const handleSubmit = () => {
    signUp({
      fullName: fullName.trim() || 'Mang Roberto Dela Cruz',
      barangay: barangay.trim() || 'Brgy. Salay, Mangaldan',
      primaryCrop,
      contact: contact.trim() || '0917-482-3319',
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.shell}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <ArrowLeft size={20} color={colors.text} />
              <Text style={styles.backText}>{t('signIn')}</Text>
            </TouchableOpacity>

            <Text style={styles.heading}>{t('createAccount')}</Text>
            <Text style={styles.subtitle}>{t('signUpSubtitle')}</Text>

            <View style={styles.card}>
              <Text style={styles.label}>{t('fullName')}</Text>
              <View style={styles.inputWrap}>
                <User size={18} color={colors.muted} />
                <TextInput
                  value={fullName}
                  onChangeText={setFullName}
                  style={styles.input}
                  placeholderTextColor={colors.muted}
                />
              </View>

              <Text style={[styles.label, styles.mt]}>{t('farmLocation')}</Text>
              <View style={styles.inputWrap}>
                <MapPin size={18} color={colors.muted} />
                <TextInput
                  value={barangay}
                  onChangeText={setBarangay}
                  style={styles.input}
                  placeholderTextColor={colors.muted}
                />
              </View>

              <Text style={[styles.label, styles.mt]}>{t('primaryCrop')}</Text>
              <View style={styles.cropRow}>
                {(['Palay', 'Corn', 'Both'] as PrimaryCropSelection[]).map((crop) => {
                  const active = primaryCrop === crop;
                  return (
                    <TouchableOpacity
                      key={crop}
                      onPress={() => setPrimaryCrop(crop)}
                      style={[styles.cropChip, active && styles.cropChipActive]}
                    >
                      <Text style={[styles.cropChipText, active && styles.cropChipTextActive]}>
                        {crop === 'Both' ? t('both') : crop}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={[styles.label, styles.mt]}>{t('phoneOrEmail')}</Text>
              <View style={styles.inputWrap}>
                <Phone size={18} color={colors.muted} />
                <TextInput
                  value={contact}
                  onChangeText={setContact}
                  style={styles.input}
                  placeholderTextColor={colors.muted}
                />
              </View>

              <Text style={[styles.label, styles.mt]}>{t('password')}</Text>
              <View style={styles.inputWrap}>
                <Lock size={18} color={colors.muted} />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  style={styles.input}
                  placeholderTextColor={colors.muted}
                />
              </View>

              <TouchableOpacity
                onPress={handleSubmit}
                style={styles.primaryBtn}
                activeOpacity={0.85}
              >
                <Text style={styles.primaryBtnText}>{t('signUp')}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.switchRow}>
              <Text style={styles.switchMuted}>{t('alreadyHaveAccount')}</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.switchLink}> {t('signIn')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  flex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
  },
  shell: {
    width: '100%',
    maxWidth: 440,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    marginBottom: 14,
    paddingVertical: 4,
  },
  backText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.muted,
    marginTop: 5,
    marginBottom: 18,
    lineHeight: 20,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  mt: { marginTop: 14 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    minHeight: 48,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    paddingVertical: 10,
  },
  cropRow: {
    flexDirection: 'row',
    gap: 8,
  },
  cropChip: {
    flex: 1,
    minHeight: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cropChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  cropChipText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  cropChipTextActive: {
    color: colors.white,
  },
  primaryBtn: {
    marginTop: 20,
    backgroundColor: colors.primary,
    borderRadius: 14,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.white,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 18,
    marginBottom: 16,
  },
  switchMuted: {
    fontSize: 14,
    color: colors.muted,
  },
  switchLink: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.primary,
  },
});
