import React, { useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Bell,
  Camera,
  ChevronRight,
  Clock,
  TrendingUp,
  Wifi,
  WifiOff,
  AlertTriangle,
  X,
  History,
  Package,
  BarChart3,
  SlidersHorizontal,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { MARKET_SNAPSHOTS } from '../data/mockData';
import { colors, radius } from '../theme/colors';
import { useResponsiveLayout } from '../utils/responsive';
import { OfflineBanner } from '../components/OfflineBanner';
import { GradeBadge, GrainThumbnail, SyncBadge } from '../components/Badges';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const {
    user,
    isOffline,
    toggleOffline,
    lastSyncedLabel,
    scans,
    pendingSyncCount,
    language,
    t,
  } = useApp();
  const { horizontalPadding, contentMaxWidth, floatingNavClearance, isCompact } =
    useResponsiveLayout();
  const [notifOpen, setNotifOpen] = useState(false);

  const spoilageWatch = scans.filter((s) => s.shelfLifeDays <= 7);
  const recentScans = scans.slice(0, 3);
  const firstName = user.fullName.split(' ').slice(0, 2).join(' ');

  const quickActions = [
    {
      key: 'history',
      label: t('qaHistory'),
      icon: History,
      iconBg: colors.primarySoft,
      iconColor: colors.primary,
      badge: undefined,
      onPress: () => navigation.navigate('ProfileScreen', { initialTab: 'history' }),
    },
    {
      key: 'storage',
      label: t('qaStorage'),
      icon: Package,
      iconBg: colors.amberSoft,
      iconColor: colors.amber,
      badge: spoilageWatch.length > 0 ? spoilageWatch.length : undefined,
      onPress: () => navigation.navigate('StorageHistory'),
    },
    {
      key: 'prices',
      label: t('qaPrices'),
      icon: BarChart3,
      iconBg: colors.sageSoft,
      iconColor: colors.primary,
      badge: undefined,
      onPress: () => navigation.navigate('AnalyticsTab'),
    },
    {
      key: 'settings',
      label: t('qaSettings'),
      icon: SlidersHorizontal,
      iconBg: colors.canvas,
      iconColor: colors.text,
      badge: pendingSyncCount > 0 ? pendingSyncCount : undefined,
      onPress: () => navigation.navigate('ProfileScreen', { initialTab: 'settings' }),
    },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: horizontalPadding,
            paddingBottom: floatingNavClearance,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.shell, { maxWidth: contentMaxWidth }]}>
          {/* Top Bar */}
          <View style={styles.topBar}>
            <View style={{ flex: 1 }}>
              <Text style={styles.greetingSub}>{t('greetingMorning')}</Text>
              <Text style={[styles.greetingName, isCompact && { fontSize: 18 }]} numberOfLines={1}>
                {firstName}
              </Text>
            </View>

            <TouchableOpacity
              onPress={toggleOffline}
              style={[
                styles.statusPill,
                isOffline ? styles.statusPillOffline : styles.statusPillOnline,
              ]}
              activeOpacity={0.8}
            >
              {isOffline ? (
                <WifiOff size={14} color={colors.amberText} />
              ) : (
                <Wifi size={14} color={colors.primary} />
              )}
              <Text
                style={[
                  styles.statusPillText,
                  { color: isOffline ? colors.amberText : colors.primary },
                ]}
              >
                {isOffline ? t('offline') : t('online')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setNotifOpen(true)}
              style={styles.notifBtn}
              accessibilityLabel="Notifications"
            >
              <Bell size={20} color={colors.text} />
              {spoilageWatch.length > 0 && <View style={styles.notifDot} />}
            </TouchableOpacity>
          </View>

          <OfflineBanner />

          {/* Hero Quick-Scan Card */}
          <View style={[styles.heroCard, isCompact && { padding: 16 }]}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>{t('heroBadge')}</Text>
            </View>
            <Text style={[styles.heroTitle, isCompact && { fontSize: 19, lineHeight: 25 }]}>
              {t('heroTitle')}
            </Text>
            <Text style={styles.heroSubtitle}>{t('heroSubtitle')}</Text>

            <TouchableOpacity
              onPress={() => navigation.navigate('ScanTab')}
              style={styles.heroCta}
              activeOpacity={0.88}
            >
              <Camera size={22} color={colors.primary} />
              <Text style={styles.heroCtaText}>{t('heroCta')}</Text>
            </TouchableOpacity>
          </View>

          {/* Quick Actions Grid */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('quickActionsTitle')}</Text>
          </View>
          <View style={styles.quickGrid}>
            {quickActions.map((qa) => {
              const Icon = qa.icon;
              return (
                <TouchableOpacity
                  key={qa.key}
                  onPress={qa.onPress}
                  style={styles.quickTile}
                  activeOpacity={0.82}
                >
                  <View style={[styles.quickIconWrap, { backgroundColor: qa.iconBg }]}>
                    <Icon size={20} color={qa.iconColor} />
                    {qa.badge !== undefined && (
                      <View style={styles.quickBadge}>
                        <Text style={styles.quickBadgeText}>{qa.badge}</Text>
                      </View>
                    )}
                  </View>
                  <Text
                    style={[styles.quickLabel, isCompact && { fontSize: 11 }]}
                    numberOfLines={1}
                  >
                    {qa.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Today's Indicative Market Snapshot */}
          <View style={styles.sectionHeader}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <Text style={styles.sectionTitle}>{t('marketSnapshotTitle')}</Text>
              <Text style={styles.sectionMeta}>
                {t('lastSynced')}: {lastSyncedLabel}
              </Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('AnalyticsTab')}>
              <Text style={styles.linkText}>{t('seeAnalytics')}</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.snapshotScroll}
          >
            {MARKET_SNAPSHOTS.map((item) => (
              <TouchableOpacity
                key={item.id}
                onPress={() => navigation.navigate('AnalyticsTab')}
                style={[styles.snapshotCard, isCompact && { width: 158 }]}
                activeOpacity={0.85}
              >
                <View style={styles.snapshotTop}>
                  <Text style={styles.snapshotCrop} numberOfLines={1}>
                    {language === 'tl' ? item.titleTl : item.titleEn}
                  </Text>
                  <View style={styles.trendPill}>
                    <TrendingUp size={12} color={colors.primary} />
                    <Text style={styles.trendText}>{item.trend}</Text>
                  </View>
                </View>
                <Text style={styles.snapshotPrice}>
                  ₱{item.minPrice.toFixed(2)}–{item.maxPrice.toFixed(2)}
                </Text>
                <Text style={styles.snapshotUnit}>per kg · {item.effectiveDate}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Storage & Spoilage Watch */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('spoilageWatchTitle')}</Text>
            <TouchableOpacity onPress={() => navigation.navigate('StorageHistory')}>
              <Text style={styles.linkText}>{t('viewAll')}</Text>
            </TouchableOpacity>
          </View>

          {spoilageWatch.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>{t('spoilageWatchEmpty')}</Text>
            </View>
          ) : (
            <View style={styles.watchStack}>
              {spoilageWatch.slice(0, 2).map((batch) => {
                const isUrgent = batch.shelfLifeDays <= 2;
                return (
                  <TouchableOpacity
                    key={batch.id}
                    onPress={() =>
                      navigation.navigate('ScanResult', { scan: batch, alreadySaved: true })
                    }
                    style={[
                      styles.watchCard,
                      isUrgent ? styles.watchCardUrgent : styles.watchCardWarn,
                    ]}
                    activeOpacity={0.85}
                  >
                    <View style={styles.watchTop}>
                      <View style={styles.watchIconTitle}>
                        <AlertTriangle
                          size={18}
                          color={isUrgent ? colors.red : colors.amber}
                        />
                        <Text style={styles.watchTitle} numberOfLines={1}>
                          {batch.variant} · {batch.condition}
                        </Text>
                      </View>
                      <GradeBadge grade={batch.grade} />
                    </View>
                    <Text style={styles.watchVerdict}>
                      {language === 'tl' ? batch.verdictTl : batch.verdictEn}
                    </Text>
                    <View style={styles.watchFooter}>
                      <View style={styles.watchTimeRow}>
                        <Clock size={14} color={isUrgent ? colors.redText : colors.amberText} />
                        <Text
                          style={[
                            styles.watchTimeText,
                            { color: isUrgent ? colors.redText : colors.amberText },
                          ]}
                        >
                          {language === 'tl' ? batch.shelfLifeRangeTl : batch.shelfLifeRangeEn}
                        </Text>
                      </View>
                      <ChevronRight size={16} color={colors.muted} />
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

          {/* Recent Scans Preview */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('recentScansTitle')}</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('ProfileScreen', { initialTab: 'history' })}
            >
              <Text style={styles.linkText}>{t('viewAll')}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.recentStack}>
            {recentScans.map((scan) => (
              <TouchableOpacity
                key={scan.id}
                onPress={() =>
                  navigation.navigate('ScanResult', { scan, alreadySaved: true })
                }
                style={styles.recentCard}
                activeOpacity={0.85}
              >
                <GrainThumbnail
                  crop={scan.crop}
                  accent={scan.photoAccent}
                  uri={scan.photoUri}
                  size={isCompact ? 46 : 52}
                />
                <View style={styles.recentBody}>
                  <View style={styles.recentTopRow}>
                    <Text style={styles.recentName}>{scan.variant}</Text>
                    <GradeBadge grade={scan.grade} />
                  </View>
                  <Text style={styles.recentMeta}>
                    {scan.condition} · ₱{scan.minPricePerKg.toFixed(2)}–
                    {scan.maxPricePerKg.toFixed(2)}/kg
                  </Text>
                  <View style={styles.recentBottomRow}>
                    <Text style={styles.recentDate}>{scan.scannedAt}</Text>
                    <SyncBadge status={scan.syncStatus} />
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Notifications Modal */}
      <Modal
        visible={notifOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setNotifOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t('notificationsTitle')}</Text>
              <TouchableOpacity
                onPress={() => setNotifOpen(false)}
                style={styles.modalCloseBtn}
              >
                <X size={18} color={colors.text} />
              </TouchableOpacity>
            </View>
            <View style={styles.notifItem}>
              <Text style={styles.notifItemTitle}>Dry Palay +4.2% in Mangaldan</Text>
              <Text style={styles.notifItemDesc}>
                Grade A Dry Palay reached ₱24.50–₱26.00/kg as of Dec 19, 2026.
              </Text>
            </View>
            <View
              style={[
                styles.notifItem,
                { backgroundColor: colors.redSoft, borderColor: '#E8B4AD' },
              ]}
            >
              <Text style={[styles.notifItemTitle, { color: colors.redText }]}>
                Spoilage Watch: {spoilageWatch.length} batch(es) need attention
              </Text>
              <Text style={styles.notifItemDesc}>
                Review freshly harvested or sacked batches with under 5 days shelf-life.
              </Text>
            </View>
            <TouchableOpacity onPress={() => setNotifOpen(false)} style={styles.modalDoneBtn}>
              <Text style={styles.modalDoneText}>{t('close')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  scrollContent: { alignItems: 'center', paddingTop: 12 },
  shell: { width: '100%' },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  greetingSub: { fontSize: 13, fontWeight: '600', color: colors.muted },
  greetingName: { fontSize: 20, fontWeight: '800', color: colors.text },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  statusPillOnline: {
    backgroundColor: colors.primarySoft,
    borderColor: '#C5DEC0',
  },
  statusPillOffline: {
    backgroundColor: colors.amberSoft,
    borderColor: colors.amber,
  },
  statusPillText: { fontSize: 12, fontWeight: '800' },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.red,
  },
  heroCard: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    marginBottom: 10,
  },
  heroBadgeText: { fontSize: 11, fontWeight: '700', color: '#E4F3E0' },
  heroTitle: { fontSize: 22, fontWeight: '800', color: colors.white, lineHeight: 28 },
  heroSubtitle: {
    fontSize: 13,
    color: '#DDEBD9',
    marginTop: 6,
    lineHeight: 19,
    marginBottom: 16,
  },
  heroCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    minHeight: 54,
    borderRadius: 14,
  },
  heroCtaText: { fontSize: 16, fontWeight: '800', color: colors.primary },
  quickGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  quickTile: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    paddingVertical: 12,
    paddingHorizontal: 6,
    alignItems: 'center',
    gap: 7,
  },
  quickIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  quickBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  quickBadgeText: { fontSize: 10, fontWeight: '800', color: colors.white },
  quickLabel: { fontSize: 12, fontWeight: '700', color: colors.text, textAlign: 'center' },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 10,
    marginTop: 4,
  },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: colors.text },
  sectionMeta: { fontSize: 11, fontWeight: '600', color: colors.muted, marginTop: 2 },
  linkText: { fontSize: 13, fontWeight: '800', color: colors.primary },
  snapshotScroll: { gap: 12, paddingBottom: 14 },
  snapshotCard: {
    width: 176,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 14,
  },
  snapshotTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  snapshotCrop: { fontSize: 13, fontWeight: '800', color: colors.text, flex: 1 },
  trendPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: colors.sageSoft,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  trendText: { fontSize: 11, fontWeight: '800', color: colors.primary },
  snapshotPrice: { fontSize: 18, fontWeight: '800', color: colors.primary },
  snapshotUnit: { fontSize: 11, fontWeight: '600', color: colors.muted, marginTop: 3 },
  watchStack: { gap: 10, marginBottom: 16 },
  watchCard: {
    borderRadius: radius.card,
    borderWidth: 1,
    padding: 14,
  },
  watchCardUrgent: {
    backgroundColor: colors.redSoft,
    borderColor: '#E5B0A8',
  },
  watchCardWarn: {
    backgroundColor: colors.amberSoft,
    borderColor: '#E8BC83',
  },
  watchTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  watchIconTitle: { flexDirection: 'row', alignItems: 'center', gap: 7, flex: 1 },
  watchTitle: { fontSize: 14, fontWeight: '800', color: colors.text, flex: 1 },
  watchVerdict: { fontSize: 13, color: colors.text, marginTop: 6, lineHeight: 18 },
  watchFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  watchTimeRow: { flexDirection: 'row', alignItems: 'center', gap: 5, flex: 1 },
  watchTimeText: { fontSize: 12, fontWeight: '800' },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 14,
  },
  emptyText: { fontSize: 13, color: colors.muted },
  recentStack: { gap: 10 },
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 12,
  },
  recentBody: { flex: 1 },
  recentTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recentName: { fontSize: 15, fontWeight: '800', color: colors.text },
  recentMeta: { fontSize: 12, fontWeight: '600', color: colors.muted, marginTop: 3 },
  recentBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 7,
  },
  recentDate: { fontSize: 11, color: colors.muted },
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
    gap: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: { fontSize: 17, fontWeight: '800', color: colors.text },
  modalCloseBtn: {
    padding: 6,
    borderRadius: 10,
    backgroundColor: colors.canvas,
  },
  notifItem: {
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: '#C5DEC0',
    borderRadius: 12,
    padding: 12,
  },
  notifItemTitle: { fontSize: 13, fontWeight: '800', color: colors.primary },
  notifItemDesc: { fontSize: 12, color: colors.text, marginTop: 3, lineHeight: 17 },
  modalDoneBtn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  modalDoneText: { fontSize: 14, fontWeight: '800', color: colors.white },
});
