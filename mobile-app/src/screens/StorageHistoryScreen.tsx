import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Package,
  ChevronRight,
} from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList, StorageCondition } from '../types';
import { colors, radius } from '../theme/colors';
import { useResponsiveLayout } from '../utils/responsive';
import { OfflineBanner } from '../components/OfflineBanner';
import { GradeBadge, GrainThumbnail, SyncBadge } from '../components/Badges';

type Props = NativeStackScreenProps<RootStackParamList, 'StorageHistory'>;
type ConditionFilter = 'All' | StorageCondition;

export const StorageHistoryScreen: React.FC<Props> = ({ navigation }) => {
  const { scans, language, t } = useApp();
  const { horizontalPadding, contentMaxWidth, isCompact } = useResponsiveLayout();
  const [condFilter, setCondFilter] = useState<ConditionFilter>('All');

  const safeCount = scans.filter((s) => s.shelfLifeDays > 7).length;
  const watchCount = scans.filter((s) => s.shelfLifeDays > 2 && s.shelfLifeDays <= 7).length;
  const urgentCount = scans.filter((s) => s.shelfLifeDays <= 2).length;

  const filtered = useMemo(() => {
    const list =
      condFilter === 'All' ? scans : scans.filter((s) => s.condition === condFilter);
    return [...list].sort((a, b) => a.shelfLifeDays - b.shelfLifeDays);
  }, [scans, condFilter]);

  const filterChips: { value: ConditionFilter; label: string }[] = [
    { value: 'All', label: t('storageAllBatches') },
    { value: 'Stored in Sacks', label: t('condSacks') },
    { value: 'Freshly Harvested', label: t('condFresh') },
    { value: 'Sun-Dried', label: t('condDried') },
  ];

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
          {/* Header */}
          <View style={styles.headerRow}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backBtn}
              accessibilityLabel="Back"
            >
              <ArrowLeft size={20} color={colors.text} />
            </TouchableOpacity>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{t('storageTitle')}</Text>
              <Text style={styles.subtitle}>{t('storageSubtitle')}</Text>
            </View>
          </View>

          <OfflineBanner />

          {/* Summary KPI Strip */}
          <View style={styles.summaryRow}>
            <View style={[styles.summaryBox, styles.summarySafe]}>
              <CheckCircle2 size={18} color={colors.primary} />
              <Text style={[styles.summaryVal, { color: colors.primary }]}>{safeCount}</Text>
              <Text style={styles.summaryLabel} numberOfLines={1}>
                {t('storageSafeCount')}
              </Text>
            </View>

            <View style={[styles.summaryBox, styles.summaryWarn]}>
              <Clock size={18} color={colors.amber} />
              <Text style={[styles.summaryVal, { color: colors.amberText }]}>{watchCount}</Text>
              <Text style={styles.summaryLabel} numberOfLines={1}>
                {t('storageWatchCount')}
              </Text>
            </View>

            <View style={[styles.summaryBox, styles.summaryUrgent]}>
              <AlertTriangle size={18} color={colors.red} />
              <Text style={[styles.summaryVal, { color: colors.redText }]}>{urgentCount}</Text>
              <Text style={styles.summaryLabel} numberOfLines={1}>
                {t('storageUrgentCount')}
              </Text>
            </View>
          </View>

          {/* Storage Condition Filters */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsScroll}
          >
            {filterChips.map((chip) => {
              const active = condFilter === chip.value;
              return (
                <TouchableOpacity
                  key={chip.value}
                  onPress={() => setCondFilter(chip.value)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {chip.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Batch Cards */}
          {filtered.length === 0 ? (
            <View style={styles.emptyCard}>
              <Package size={28} color={colors.muted} />
              <Text style={styles.emptyText}>{t('storageEmpty')}</Text>
            </View>
          ) : (
            <View style={styles.listStack}>
              {filtered.map((batch) => {
                const isUrgent = batch.shelfLifeDays <= 2;
                const isWatch = batch.shelfLifeDays > 2 && batch.shelfLifeDays <= 7;
                const barColor = isUrgent
                  ? colors.red
                  : isWatch
                  ? colors.amber
                  : colors.primary;
                const pct = Math.max(
                  8,
                  Math.min(100, Math.round((batch.shelfLifeDays / batch.maxSafeDays) * 100))
                );

                return (
                  <TouchableOpacity
                    key={batch.id}
                    onPress={() =>
                      navigation.navigate('ScanResult', { scan: batch, alreadySaved: true })
                    }
                    style={styles.batchCard}
                    activeOpacity={0.85}
                  >
                    <View style={styles.batchTop}>
                      <GrainThumbnail
                        crop={batch.crop}
                        accent={batch.photoAccent}
                        uri={batch.photoUri}
                        size={isCompact ? 48 : 54}
                      />
                      <View style={{ flex: 1 }}>
                        <View style={styles.batchTitleRow}>
                          <Text style={styles.batchTitle}>{batch.variant}</Text>
                          <GradeBadge grade={batch.grade} />
                        </View>
                        <Text style={styles.batchMeta}>
                          {batch.condition} · {batch.scannedAt}
                        </Text>
                      </View>
                      <ChevronRight size={18} color={colors.muted} />
                    </View>

                    {/* Countdown bar */}
                    <View style={styles.barWrap}>
                      <View style={styles.barHeader}>
                        <Text style={[styles.barStatus, { color: barColor }]}>
                          {language === 'tl' ? batch.shelfLifeRangeTl : batch.shelfLifeRangeEn}
                        </Text>
                        <SyncBadge status={batch.syncStatus} />
                      </View>
                      <View style={styles.barTrack}>
                        <View
                          style={[
                            styles.barFill,
                            { width: `${pct}%`, backgroundColor: barColor },
                          ]}
                        />
                      </View>
                    </View>

                    <Text style={styles.verdictLine} numberOfLines={2}>
                      {language === 'tl' ? batch.verdictTl : batch.verdictEn}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  scrollContent: { alignItems: 'center', paddingTop: 12 },
  shell: { width: '100%', gap: 14 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
  title: { fontSize: 20, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 12, color: colors.muted, marginTop: 2 },
  summaryRow: { flexDirection: 'row', gap: 10 },
  summaryBox: {
    flex: 1,
    borderRadius: radius.card,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
    gap: 4,
  },
  summarySafe: { backgroundColor: colors.primarySoft, borderColor: '#C5DEC0' },
  summaryWarn: { backgroundColor: colors.amberSoft, borderColor: '#E8BC83' },
  summaryUrgent: { backgroundColor: colors.redSoft, borderColor: '#E5B0A8' },
  summaryVal: { fontSize: 22, fontWeight: '800' },
  summaryLabel: { fontSize: 11, fontWeight: '700', color: colors.text },
  chipsScroll: { gap: 8 },
  chip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.pill,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 12.5, fontWeight: '700', color: colors.muted },
  chipTextActive: { color: colors.white },
  listStack: { gap: 12 },
  batchCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 14,
    gap: 10,
  },
  batchTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  batchTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  batchTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
  batchMeta: { fontSize: 12, color: colors.muted, marginTop: 3 },
  barWrap: { gap: 6 },
  barHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  barStatus: { fontSize: 12, fontWeight: '800', flex: 1 },
  barTrack: {
    height: 9,
    borderRadius: 999,
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: 999 },
  verdictLine: { fontSize: 12.5, color: colors.text, lineHeight: 18 },
  emptyCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 28,
    alignItems: 'center',
    gap: 8,
  },
  emptyText: { fontSize: 13.5, fontWeight: '600', color: colors.muted },
});
