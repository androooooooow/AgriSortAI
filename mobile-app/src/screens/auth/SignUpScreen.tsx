import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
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
import { useResponsiveLayout } from '../../utils/responsive';
import { FarmlandBackground } from '../../components/FarmlandBackground';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

export const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  const { signUp, t } = useApp();
  const { horizontalPadding, isCompact } = useResponsiveLayout();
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
    <FarmlandBackground scrimOpacity={0.28}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingHorizontal: horizontalPadding },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.shell}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backPill}>
              <ArrowLeft size={18} color={colors.text} />
              <Text style={styles.backText}>{t('signIn')}</Text>
            </TouchableOpacity>

            <View style={[styles.card, isCompact && styles.cardCompact]}>
              <Text style={[styles.heading, isCompact && styles.headingCompact]}>
                {t('createAccount')}
              </Text>
              <Text style={styles.subtitle}>{t('signUpSubtitle')}</Text>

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

            <View style={styles.switchPill}>
              <Text style={styles.switchMuted}>{t('alreadyHaveAccount')}</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.switchLink}> {t('signIn')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </FarmlandBackground>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
  },
  shell: {
    width: '100%',
    maxWidth: 440,
  },
  backPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    marginBottom: 14,
    backgroundColor: 'rgba(253, 251, 247, 0.94)',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(226, 220, 203, 0.95)',
  },
  backText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.text,
  },
  card: {
    backgroundColor: 'rgba(253, 251, 247, 0.95)',
    borderWidth: 1,
    borderColor: 'rgba(226, 220, 203, 0.95)',
    borderRadius: 24,
    padding: 22,
    shadowColor: '#1E261E',
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  cardCompact: {
    padding: 18,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },
  headingCompact: {
    fontSize: 19,
  },
  subtitle: {
    fontSize: 13.5,
    color: colors.muted,
    marginTop: 5,
    marginBottom: 16,
    lineHeight: 19,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  mt: { marginTop: 12 },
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
    marginTop: 18,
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
  switchPill: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 16,
    marginBottom: 12,
    backgroundColor: 'rgba(253, 251, 247, 0.92)',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(226, 220, 203, 0.9)',
  },
  switchMuted: {
    fontSize: 13.5,
    color: colors.muted,
    fontWeight: '600',
  },
  switchLink: {
    fontSize: 13.5,
    fontWeight: '800',
    color: colors.primary,
  },
});
