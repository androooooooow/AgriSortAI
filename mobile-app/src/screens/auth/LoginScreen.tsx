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
import { Sprout, Phone, Lock, CheckSquare, Square, WifiOff } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useApp } from '../../context/AppContext';
import { AuthStackParamList } from '../../types';
import { colors, radius } from '../../theme/colors';
import { useResponsiveLayout } from '../../utils/responsive';
import { FarmlandBackground } from '../../components/FarmlandBackground';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { login, t, language, setLanguage } = useApp();
  const { horizontalPadding, isCompact } = useResponsiveLayout();
  const [contact, setContact] = useState('0917-482-3319');
  const [password, setPassword] = useState('farmer123');
  const [rememberMe, setRememberMe] = useState(true);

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
            {/* Top Brand & Language Switch */}
            <View style={styles.topRow}>
              <View style={styles.brandBadge}>
                <View style={styles.logoWrap}>
                  <Sprout size={20} color={colors.white} />
                </View>
                <View>
                  <Text style={styles.brandTitle}>AgriSort AI</Text>
                  <Text style={styles.brandSub}>Mangaldan, Pangasinan</Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => setLanguage(language === 'en' ? 'tl' : 'en')}
                style={styles.langToggle}
              >
                <Text style={styles.langToggleText}>
                  {language === 'en' ? 'Tagalog' : 'English'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Elevated Frosted Soft Cream Login Card */}
            <View style={[styles.card, isCompact && styles.cardCompact]}>
              <Text style={[styles.heading, isCompact && styles.headingCompact]}>
                {t('welcomeBack')}
              </Text>
              <Text style={styles.subtitle}>{t('loginSubtitle')}</Text>

              <Text style={styles.label}>{t('phoneOrEmail')}</Text>
              <View style={styles.inputWrap}>
                <Phone size={18} color={colors.muted} />
                <TextInput
                  value={contact}
                  onChangeText={setContact}
                  placeholder="0917-xxx-xxxx"
                  placeholderTextColor={colors.muted}
                  style={styles.input}
                />
              </View>

              <Text style={[styles.label, { marginTop: 14 }]}>{t('password')}</Text>
              <View style={styles.inputWrap}>
                <Lock size={18} color={colors.muted} />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  placeholder="••••••••"
                  placeholderTextColor={colors.muted}
                  style={styles.input}
                />
              </View>

              <TouchableOpacity
                onPress={() => setRememberMe((prev) => !prev)}
                style={styles.rememberRow}
                activeOpacity={0.7}
              >
                {rememberMe ? (
                  <CheckSquare size={20} color={colors.primary} />
                ) : (
                  <Square size={20} color={colors.muted} />
                )}
                <Text style={styles.rememberText}>{t('rememberMe')}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => login(contact)}
                style={styles.primaryBtn}
                activeOpacity={0.85}
              >
                <Text style={styles.primaryBtnText}>{t('signIn')}</Text>
              </TouchableOpacity>

              <View style={styles.offlineNote}>
                <WifiOff size={15} color={colors.primary} />
                <Text style={styles.offlineNoteText}>{t('worksOfflineNote')}</Text>
              </View>
            </View>

            <View style={styles.switchPill}>
              <Text style={styles.switchMuted}>{t('noAccount')}</Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                <Text style={styles.switchLink}> {t('signUp')}</Text>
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
    paddingVertical: 20,
  },
  shell: {
    width: '100%',
    maxWidth: 440,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
    gap: 10,
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(253, 251, 247, 0.94)',
    paddingVertical: 8,
    paddingLeft: 8,
    paddingRight: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(226, 220, 203, 0.95)',
  },
  logoWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
  },
  brandSub: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.muted,
  },
  langToggle: {
    backgroundColor: 'rgba(253, 251, 247, 0.94)',
    borderWidth: 1,
    borderColor: 'rgba(226, 220, 203, 0.95)',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.pill,
  },
  langToggleText: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.primary,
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
    fontSize: 23,
    fontWeight: '800',
    color: colors.text,
  },
  headingCompact: {
    fontSize: 20,
  },
  subtitle: {
    fontSize: 13.5,
    color: colors.muted,
    marginTop: 5,
    lineHeight: 19,
    marginBottom: 18,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    minHeight: 50,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    paddingVertical: 10,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
    marginBottom: 18,
  },
  rememberText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  primaryBtn: {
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
  offlineNote: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.primarySoft,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  offlineNoteText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    lineHeight: 17,
  },
  switchPill: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 16,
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
