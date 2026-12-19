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
import { Sprout, Phone, Lock, CheckSquare, Square, WifiOff } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useApp } from '../../context/AppContext';
import { AuthStackParamList } from '../../types';
import { colors, radius } from '../../theme/colors';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { login, t, language, setLanguage } = useApp();
  const [contact, setContact] = useState('0917-482-3319');
  const [password, setPassword] = useState('farmer123');
  const [rememberMe, setRememberMe] = useState(true);

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.shell}>
            <View style={styles.topRow}>
              <View style={styles.logoWrap}>
                <Sprout size={26} color={colors.white} />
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

            <Text style={styles.heading}>{t('welcomeBack')}</Text>
            <Text style={styles.subtitle}>{t('loginSubtitle')}</Text>

            <View style={styles.card}>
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

            <View style={styles.switchRow}>
              <Text style={styles.switchMuted}>{t('noAccount')}</Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                <Text style={styles.switchLink}> {t('signUp')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  flex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  shell: {
    width: '100%',
    maxWidth: 440,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },
  logoWrap: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langToggle: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
  },
  langToggleText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.muted,
    marginTop: 6,
    lineHeight: 20,
    marginBottom: 20,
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
    marginTop: 16,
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
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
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
