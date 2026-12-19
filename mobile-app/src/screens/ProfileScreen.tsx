import React, { useEffect, useMemo, useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  MapPin,
  Search,
  RefreshCw,
  Globe,
  WifiOff,
  LogOut,
  Edit3,
  CheckCircle2,
  Clock,
  Package,
} from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { PrimaryCropSelection, RootStackParamList } from '../types';
import { colors, radius } from '../theme/colors';
import { useResponsiveLayout } from '../utils/responsive';
import { OfflineBanner } from '../components/OfflineBanner';
import { GradeBadge, GrainThumbnail, SyncBadge } from '../components/Badges';

type Props = NativeStackScreenProps<RootStackParamList, 'ProfileScreen'>;
type HistoryFilter = 'All' | 'Palay' | 'Corn' | 'Pending Sync';

export const ProfileScreen: React.FC<Props> = ({ route, navigation }) => {
  const {
    user,
    updateProfile,
    logout,
    scans,
    isOffline,
    setIsOffline,
    language,
    setLanguage,
    pendingSyncCount,
    lastSyncedLabel,
    syncNow,
    t,
  } = useApp();
  const { horizontalPadding, contentMaxWidth } = useResponsiveLayout();

  const initialTab = route.params?.initialTab ?? 'history';
  const [subTab, setSubTab] = useState<'history' | 'settings'>(initialTab);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<HistoryFilter>('All');
  const [justSynced, setJustSynced] = useState(false);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editName, setEditName] = useState(user.fullName);
  const [editBarangay, setEditBarangay] = useState(user.barangay);
  const [editCrop, setEditCrop] = useState<PrimaryCropSelection>(user.primaryCrop);

  useEffect(() => {
    if (route.params?.initialTab) {
      setSubTab(route.params.initialTab);
    }
  }, [route.params?.initialTab]);

  const filteredScans = useMemo(() => {
    return scans.filter((scan) => {
      if (filter === 'Palay' && scan.crop !== 'Palay') return false;
      if (filter === 'Corn' && scan.crop !== 'Corn') return false;
      if (filter === 'Pending Sync' && scan.syncStatus !== 'Pending Sync') return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          scan.variant.toLowerCase().includes(q) ||
          scan.grade.toLowerCase().includes(q) ||
          scan.scannedAt.toLowerCase().includes(q) ||
          scan.condition.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [scans, filter, search]);

  const handleSync = () => {
    if (isOffline) return;
    syncNow();
    setJustSynced(true);
    setTimeout(() => setJustSynced(false), 2600);
  };

  const handleSaveProfile = () => {
    updateProfile({
      ...user,
      fullName: editName.trim() || user.fullName,
      barangay: editBarangay.trim() || user.barangay,
      primaryCrop: editCrop,
    });
    setEditModalOpen(false);
  };

  const initials = user.fullName
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('');

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingHorizontal: horizontalPadding, paddingBottom: 36 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.shell, { maxWidth: contentMaxWidth }]}>
          {/* Top Back Bar */}
          <View style={styles.topHeader}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backBtn}
              accessibilityLabel="Back"
            >
              <ArrowLeft size={20} color={colors.text} />
            </TouchableOpacity>
            <Text style={styles.topHeaderTitle}>{t('profileTitle')}</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('StorageHistory')}
              style={styles.storageQuickPill}
            >
              <Package size={15} color={colors.primary} />
              <Text style={styles.storageQuickText}>{t('qaStorage')}</Text>
            </TouchableOpacity>
          </View>

          <OfflineBanner />

          {/* Farmer Profile Header */}
          <View style={styles.profileCard}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.farmerName}>{user.fullName}</Text>
              <View style={styles.locRow}>
                <MapPin size={13} color={colors.muted} />
                <Text style={styles.farmerLoc}>{user.barangay}</Text>
              </View>
              <View style={styles.badgeRow}>
                <View style={styles.cropTag}>
                  <Text style={styles.cropTagText}>
                    {user.primaryCrop === 'Both' ? 'Palay & Corn' : user.primaryCrop}
                  </Text>
                </View>
                <View style={styles.totalTag}>
                  <Text style={styles.totalTagText}>
                    {scans.length} {t('totalScansBadge')}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Sub-Tabs */}
          <View style={styles.subTabBar}>
            <TouchableOpacity
              onPress={() => setSubTab('history')}
              style={[styles.subTabBtn, subTab === 'history' && styles.subTabBtnActive]}
            >
              <Text style={[styles.subTabText, subTab === 'history' && styles.subTabTextActive]}>
                {t('subTabHistory')} ({scans.length})
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setSubTab('settings')}
              style={[styles.subTabBtn, subTab === 'settings' && styles.subTabBtnActive]}
            >
              <Text style={[styles.subTabText, subTab === 'settings' && styles.subTabTextActive]}>
                {t('subTabSettings')}
              </Text>
            </TouchableOpacity>
          </View>

          {subTab === 'history' ? (
            <View style={styles.sectionGap}>
              <View style={styles.searchWrap}>
                <Search size={17} color={colors.muted} />
                <TextInput
                  value={search}
                  onChangeText={setSearch}
                  placeholder={t('searchHistoryPlaceholder')}
                  placeholderTextColor={colors.muted}
                  style={styles.searchInput}
                />
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterChips}
              >
                {(['All', 'Palay', 'Corn', 'Pending Sync'] as HistoryFilter[]).map((item) => {
                  const active = filter === item;
                  const label =
                    item === 'All'
                      ? t('filterAll')
                      : item === 'Pending Sync'
                      ? `${t('pendingSync')} (${pendingSyncCount})`
                      : item;
                  return (
                    <TouchableOpacity
                      key={item}
                      onPress={() => setFilter(item)}
                      style={[styles.filterChip, active && styles.filterChipActive]}
                    >
                      <Text style={[styles.filterChipText, active && styles.filterChipTextActive]}>
                        {label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              {filteredScans.length === 0 ? (
                <View style={styles.card}>
                  <Text style={styles.emptyText}>{t('noScansMatch')}</Text>
                </View>
              ) : (
                <View style={styles.historyList}>
                  {filteredScans.map((scan) => (
                    <TouchableOpacity
                      key={scan.id}
                      onPress={() =>
                        navigation.navigate('ScanResult', { scan, alreadySaved: true })
                      }
                      style={styles.historyCard}
                      activeOpacity={0.85}
                    >
                      <GrainThumbnail
                        crop={scan.crop}
                        accent={scan.photoAccent}
                        uri={scan.photoUri}
                        size={56}
                      />
                      <View style={{ flex: 1 }}>
                        <View style={styles.histTop}>
                          <Text style={styles.histTitle}>{scan.variant}</Text>
                          <GradeBadge grade={scan.grade} />
                        </View>
                        <Text style={styles.histVerdict} numberOfLines={1}>
                          {language === 'tl' ? scan.verdictTl : scan.verdictEn}
                        </Text>
                        <View style={styles.histMetaRow}>
                          <View style={styles.histShelf}>
                            <Clock size={12} color={colors.muted} />
                            <Text style={styles.histMetaText}>~{scan.shelfLifeDays}d</Text>
                          </View>
                          <Text style={styles.histPrice}>
                            ₱{scan.minPricePerKg.toFixed(2)}–{scan.maxPricePerKg.toFixed(2)}/kg
                          </Text>
                          <SyncBadge status={scan.syncStatus} />
                        </View>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          ) : (
            <View style={styles.sectionGap}>
              <View style={styles.card}>
                <View style={styles.cardTitleRow}>
                  <Globe size={18} color={colors.primary} />
                  <Text style={styles.cardTitle}>{t('languageTitle')}</Text>
                </View>
                <View style={styles.langRow}>
                  <TouchableOpacity
                    onPress={() => setLanguage('en')}
                    style={[styles.langBtn, language === 'en' && styles.langBtnActive]}
                  >
                    <Text style={[styles.langBtnText, language === 'en' && styles.langBtnTextActive]}>
                      English
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setLanguage('tl')}
                    style={[styles.langBtn, language === 'tl' && styles.langBtnActive]}
                  >
                    <Text style={[styles.langBtnText, language === 'tl' && styles.langBtnTextActive]}>
                      Tagalog
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.card}>
                <View style={styles.cardTitleRow}>
                  <WifiOff size={18} color={colors.amber} />
                  <Text style={styles.cardTitle}>{t('offlineSyncPanelTitle')}</Text>
                </View>

                <View style={styles.syncStatRow}>
                  <Text style={styles.syncLabel}>{t('cachedPriceDateLabel')}</Text>
                  <Text style={styles.syncVal}>{lastSyncedLabel}</Text>
                </View>
                <View style={styles.syncStatRow}>
                  <Text style={styles.syncLabel}>{t('pendingOfflineScansLabel')}</Text>
                  <Text
                    style={[
                      styles.syncVal,
                      { color: pendingSyncCount > 0 ? colors.amberText : colors.primary },
                    ]}
                  >
                    {pendingSyncCount}
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={handleSync}
                  disabled={isOffline}
                  style={[styles.syncBtn, isOffline && styles.syncBtnDisabled]}
                  activeOpacity={0.85}
                >
                  {justSynced ? (
                    <CheckCircle2 size={18} color={colors.white} />
                  ) : (
                    <RefreshCw size={18} color={colors.white} />
                  )}
                  <Text style={styles.syncBtnText}>
                    {justSynced ? t('allSyncedMsg') : t('syncNow')}
                  </Text>
                </TouchableOpacity>

                <View style={styles.simRow}>
                  <View style={{ flex: 1, paddingRight: 10 }}>
                    <Text style={styles.simTitle}>{t('simulateOfflineTitle')}</Text>
                    <Text style={styles.simDesc}>{t('simulateOfflineDesc')}</Text>
                  </View>
                  <Switch
                    value={isOffline}
                    onValueChange={setIsOffline}
                    trackColor={{ false: colors.border, true: colors.amber }}
                    thumbColor={colors.white}
                  />
                </View>
              </View>

              <View style={styles.accountActions}>
                <TouchableOpacity
                  onPress={() => {
                    setEditName(user.fullName);
                    setEditBarangay(user.barangay);
                    setEditCrop(user.primaryCrop);
                    setEditModalOpen(true);
                  }}
                  style={styles.editBtn}
                >
                  <Edit3 size={18} color={colors.primary} />
                  <Text style={styles.editBtnText}>{t('editProfile')}</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
                  <LogOut size={18} color={colors.redText} />
                  <Text style={styles.logoutBtnText}>{t('logout')}</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      <Modal
        visible={editModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setEditModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{t('editProfile')}</Text>

            <Text style={styles.modalLabel}>{t('fullName')}</Text>
            <TextInput value={editName} onChangeText={setEditName} style={styles.modalInput} />

            <Text style={styles.modalLabel}>{t('farmLocation')}</Text>
            <TextInput
              value={editBarangay}
              onChangeText={setEditBarangay}
              style={styles.modalInput}
            />

            <Text style={styles.modalLabel}>{t('primaryCrop')}</Text>
            <View style={styles.langRow}>
              {(['Palay', 'Corn', 'Both'] as PrimaryCropSelection[]).map((c) => {
                const active = editCrop === c;
                return (
                  <TouchableOpacity
                    key={c}
                    onPress={() => setEditCrop(c)}
                    style={[styles.langBtn, active && styles.langBtnActive]}
                  >
                    <Text style={[styles.langBtnText, active && styles.langBtnTextActive]}>
                      {c === 'Both' ? t('both') : c}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                onPress={() => setEditModalOpen(false)}
                style={styles.modalCancel}
              >
                <Text style={styles.modalCancelText}>{t('cancel')}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleSaveProfile} style={styles.modalSave}>
                <Text style={styles.modalSaveText}>{t('saveProfile')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  scrollContent: { alignItems: 'center', paddingTop: 12 },
  shell: { width: '100%', gap: 14 },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topHeaderTitle: { flex: 1, fontSize: 19, fontWeight: '800', color: colors.text },
  storageQuickPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: '#C5DEC0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.pill,
  },
  storageQuickText: { fontSize: 12, fontWeight: '800', color: colors.primary },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 16,
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 21, fontWeight: '800', color: colors.white },
  farmerName: { fontSize: 18, fontWeight: '800', color: colors.text },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  farmerLoc: { fontSize: 12.5, color: colors.muted, fontWeight: '600', flex: 1 },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 },
  cropTag: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  cropTagText: { fontSize: 11, fontWeight: '800', color: colors.primary },
  totalTag: {
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  totalTagText: { fontSize: 11, fontWeight: '700', color: colors.text },
  subTabBar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 4,
  },
  subTabBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subTabBtnActive: { backgroundColor: colors.primary },
  subTabText: { fontSize: 13.5, fontWeight: '800', color: colors.muted },
  subTabTextActive: { color: colors.white },
  sectionGap: { gap: 12 },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    minHeight: 48,
  },
  searchInput: { flex: 1, fontSize: 14, color: colors.text },
  filterChips: { gap: 8 },
  filterChip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.pill,
  },
  filterChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  filterChipText: { fontSize: 12.5, fontWeight: '700', color: colors.muted },
  filterChipTextActive: { color: colors.white },
  historyList: { gap: 10 },
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 12,
  },
  histTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  histTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
  histVerdict: { fontSize: 12, color: colors.muted, marginTop: 3 },
  histMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginTop: 7,
    gap: 6,
  },
  histShelf: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  histMetaText: { fontSize: 11.5, fontWeight: '700', color: colors.muted },
  histPrice: { fontSize: 12, fontWeight: '800', color: colors.primary },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 16,
  },
  emptyText: { fontSize: 13, color: colors.muted, textAlign: 'center' },
  cardTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  cardTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
  langRow: { flexDirection: 'row', gap: 8 },
  langBtn: {
    flex: 1,
    minHeight: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langBtnActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  langBtnText: { fontSize: 14, fontWeight: '700', color: colors.text },
  langBtnTextActive: { color: colors.white },
  syncStatRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.canvas,
  },
  syncLabel: { fontSize: 13, color: colors.muted, fontWeight: '600' },
  syncVal: { fontSize: 13, fontWeight: '800', color: colors.text },
  syncBtn: {
    marginTop: 14,
    backgroundColor: colors.primary,
    borderRadius: 12,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  syncBtnDisabled: { backgroundColor: '#98A895' },
  syncBtnText: { fontSize: 14, fontWeight: '800', color: colors.white },
  simRow: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  simTitle: { fontSize: 14, fontWeight: '800', color: colors.text },
  simDesc: { fontSize: 12, color: colors.muted, marginTop: 2, lineHeight: 17 },
  accountActions: { gap: 10 },
  editBtn: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderRadius: 14,
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  editBtnText: { fontSize: 14, fontWeight: '800', color: colors.primary },
  logoutBtn: {
    backgroundColor: colors.redSoft,
    borderWidth: 1,
    borderColor: '#E5B0A8',
    borderRadius: 14,
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  logoutBtnText: { fontSize: 14, fontWeight: '800', color: colors.redText },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(30,38,30,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
  },
  modalTitle: { fontSize: 18, fontWeight: '800', color: colors.text, marginBottom: 14 },
  modalLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.muted,
    marginBottom: 6,
    marginTop: 10,
  },
  modalInput: {
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    minHeight: 46,
    fontSize: 14,
    color: colors.text,
  },
  modalFooter: { flexDirection: 'row', gap: 10, marginTop: 20 },
  modalCancel: {
    flex: 1,
    minHeight: 46,
    borderRadius: 12,
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelText: { fontSize: 14, fontWeight: '700', color: colors.muted },
  modalSave: {
    flex: 1,
    minHeight: 46,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSaveText: { fontSize: 14, fontWeight: '800', color: colors.white },
});
