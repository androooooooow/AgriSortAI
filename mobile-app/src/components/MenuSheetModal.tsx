import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  X,
  User,
  History,
  Package,
  Settings,
  WifiOff,
  Globe,
  LogOut,
  ChevronRight,
  MapPin,
} from 'lucide-react-native';
import { useApp } from '../context/AppContext';
import { colors, radius } from '../theme/colors';
import { useResponsiveLayout } from '../utils/responsive';

interface MenuSheetModalProps {
  visible: boolean;
  onClose: () => void;
  onNavigateProfile: (initialTab: 'history' | 'settings') => void;
  onNavigateStorage: () => void;
}

export const MenuSheetModal: React.FC<MenuSheetModalProps> = ({
  visible,
  onClose,
  onNavigateProfile,
  onNavigateStorage,
}) => {
  const {
    user,
    scans,
    pendingSyncCount,
    isOffline,
    setIsOffline,
    language,
    setLanguage,
    logout,
    t,
  } = useApp();
  const { insets, contentMaxWidth } = useResponsiveLayout();

  const initials = user.fullName
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('');

  const menuItems = [
    {
      key: 'profile',
      title: t('profileTitle'),
      desc: t('menuProfileDesc'),
      icon: User,
      iconBg: colors.primarySoft,
      iconColor: colors.primary,
      badge: `${scans.length}`,
      onPress: () => {
        onClose();
        onNavigateProfile('history');
      },
    },
    {
      key: 'storage',
      title: t('menuStorageTitle'),
      desc: t('menuStorageDesc'),
      icon: Package,
      iconBg: colors.amberSoft,
      iconColor: colors.amber,
      badge: undefined,
      onPress: () => {
        onClose();
        onNavigateStorage();
      },
    },
    {
      key: 'history',
      title: t('qaHistory'),
      desc: t('menuHistoryDesc'),
      icon: History,
      iconBg: colors.sageSoft,
      iconColor: colors.primary,
      badge: undefined,
      onPress: () => {
        onClose();
        onNavigateProfile('history');
      },
    },
    {
      key: 'settings',
      title: t('subTabSettings'),
      desc: t('menuSettingsDesc'),
      icon: Settings,
      iconBg: colors.canvas,
      iconColor: colors.text,
      badge: pendingSyncCount > 0 ? `${pendingSyncCount} ${t('pendingSync')}` : undefined,
      onPress: () => {
        onClose();
        onNavigateProfile('settings');
      },
    },
  ];

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />

        <View
          style={[
            styles.sheet,
            {
              maxWidth: contentMaxWidth,
              paddingBottom: Math.max(insets.bottom, 16) + 8,
            },
          ]}
        >
          {/* Drag Handle */}
          <View style={styles.handleBar} />

          {/* Sheet Header */}
          <View style={styles.sheetHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.sheetTitle}>{t('menuTitle')}</Text>
              <Text style={styles.sheetSub}>{t('menuSubtitle')}</Text>
            </View>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeBtn}
              accessibilityLabel={t('close')}
            >
              <X size={18} color={colors.text} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
            {/* Farmer Mini Card */}
            <View style={styles.farmerMini}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{initials}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.farmerName} numberOfLines={1}>
                  {user.fullName}
                </Text>
                <View style={styles.locRow}>
                  <MapPin size={12} color={colors.muted} />
                  <Text style={styles.farmerLoc} numberOfLines={1}>
                    {user.barangay}
                  </Text>
                </View>
              </View>
              <View style={styles.cropPill}>
                <Text style={styles.cropPillText}>
                  {user.primaryCrop === 'Both' ? 'Palay & Corn' : user.primaryCrop}
                </Text>
              </View>
            </View>

            {/* Primary Navigation Links */}
            <View style={styles.linksStack}>
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <TouchableOpacity
                    key={item.key}
                    onPress={item.onPress}
                    style={styles.linkCard}
                    activeOpacity={0.82}
                  >
                    <View style={[styles.linkIconBox, { backgroundColor: item.iconBg }]}>
                      <Icon size={20} color={item.iconColor} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <View style={styles.linkTitleRow}>
                        <Text style={styles.linkTitle}>{item.title}</Text>
                        {item.badge && (
                          <View style={styles.badgePill}>
                            <Text style={styles.badgePillText}>{item.badge}</Text>
                          </View>
                        )}
                      </View>
                      <Text style={styles.linkDesc} numberOfLines={2}>
                        {item.desc}
                      </Text>
                    </View>
                    <ChevronRight size={18} color={colors.muted} />
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Quick Controls: Offline Simulator + Language */}
            <View style={styles.controlsBox}>
              <View style={styles.controlRow}>
                <View style={styles.controlLeft}>
                  <WifiOff size={17} color={isOffline ? colors.amber : colors.muted} />
                  <Text style={styles.controlLabel}>{t('simulateOfflineTitle')}</Text>
                </View>
                <Switch
                  value={isOffline}
                  onValueChange={setIsOffline}
                  trackColor={{ false: colors.border, true: colors.amber }}
                  thumbColor={colors.white}
                />
              </View>

              <View style={styles.divider} />

              <View style={styles.controlRow}>
                <View style={styles.controlLeft}>
                  <Globe size={17} color={colors.primary} />
                  <Text style={styles.controlLabel}>{t('languageTitle')}</Text>
                </View>
                <View style={styles.langToggleGroup}>
                  <TouchableOpacity
                    onPress={() => setLanguage('en')}
                    style={[styles.langMini, language === 'en' && styles.langMiniActive]}
                  >
                    <Text
                      style={[styles.langMiniText, language === 'en' && styles.langMiniTextActive]}
                    >
                      EN
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setLanguage('tl')}
                    style={[styles.langMini, language === 'tl' && styles.langMiniActive]}
                  >
                    <Text
                      style={[styles.langMiniText, language === 'tl' && styles.langMiniTextActive]}
                    >
                      TL
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Logout */}
            <TouchableOpacity
              onPress={() => {
                onClose();
                logout();
              }}
              style={styles.logoutBtn}
              activeOpacity={0.85}
            >
              <LogOut size={17} color={colors.redText} />
              <Text style={styles.logoutText}>{t('logout')}</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(30, 38, 30, 0.48)',
  },
  sheet: {
    width: '100%',
    maxHeight: '86%',
    backgroundColor: colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 18,
    paddingTop: 10,
  },
  handleBar: {
    width: 44,
    height: 5,
    borderRadius: 999,
    backgroundColor: colors.border,
    alignSelf: 'center',
    marginBottom: 12,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  sheetTitle: { fontSize: 19, fontWeight: '800', color: colors.text },
  sheetSub: { fontSize: 12, color: colors.muted, marginTop: 2 },
  closeBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollBody: { gap: 12, paddingBottom: 8 },
  farmerMini: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 16, fontWeight: '800', color: colors.white },
  farmerName: { fontSize: 15, fontWeight: '800', color: colors.text },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  farmerLoc: { fontSize: 11.5, color: colors.muted, flex: 1 },
  cropPill: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  cropPillText: { fontSize: 11, fontWeight: '800', color: colors.primary },
  linksStack: { gap: 9 },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 12,
  },
  linkIconBox: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  linkTitle: { fontSize: 14.5, fontWeight: '800', color: colors.text },
  badgePill: {
    backgroundColor: colors.amberSoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  badgePillText: { fontSize: 10.5, fontWeight: '800', color: colors.amberText },
  linkDesc: { fontSize: 12, color: colors.muted, marginTop: 2, lineHeight: 16 },
  controlsBox: {
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  controlLeft: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  controlLabel: { fontSize: 13.5, fontWeight: '700', color: colors.text },
  divider: { height: 1, backgroundColor: colors.border },
  langToggleGroup: { flexDirection: 'row', gap: 6 },
  langMini: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  langMiniActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  langMiniText: { fontSize: 12, fontWeight: '800', color: colors.muted },
  langMiniTextActive: { color: colors.white },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.redSoft,
    borderWidth: 1,
    borderColor: '#E5B0A8',
    borderRadius: 14,
    minHeight: 48,
  },
  logoutText: { fontSize: 14, fontWeight: '800', color: colors.redText },
});
