import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Sparkles, MapPin, TrendingUp } from 'lucide-react-native';
import { useApp } from '../context/AppContext';
import {
  AI_MARKET_INSIGHT,
  ANALYTICS_TRENDS,
  GRADE_COMPARISON,
  LOCAL_MARKET_TABLE,
} from '../data/mockData';
import { CropType, TimeframeKey } from '../types';
import { colors, radius } from '../theme/colors';
import { useResponsiveLayout } from '../utils/responsive';
import { OfflineBanner } from '../components/OfflineBanner';
import { PriceTrendChart } from '../components/PriceTrendChart';

export const AnalyticsScreen: React.FC = () => {
  const { language, lastSyncedLabel, t } = useApp();
  const { horizontalPadding, contentMaxWidth, floatingNavClearance } = useResponsiveLayout();
  const [crop, setCrop] = useState<CropType>('Palay');
  const [timeframe, setTimeframe] = useState<TimeframeKey>('7D');

  const trendData = ANALYTICS_TRENDS[crop][timeframe];
  const gradeCards = GRADE_COMPARISON[crop];
  const marketRows = LOCAL_MARKET_TABLE[crop];
  const insightText = language === 'tl' ? AI_MARKET_INSIGHT[crop].tl : AI_MARKET_INSIGHT[crop].en;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingHorizontal: horizontalPadding, paddingBottom: floatingNavClearance },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.shell, { maxWidth: contentMaxWidth }]}>
          <Text style={styles.heading}>{t('analyticsTitle')}</Text>
          <Text style={styles.subtitle}>
            {t('analyticsSubtitle')} · {lastSyncedLabel}
          </Text>

          <OfflineBanner />

          {/* Crop Toggle + Timeframe Filter */}
          <View style={styles.filterRow}>
            <View style={styles.segmented}>
              {(['Palay', 'Corn'] as CropType[]).map((c) => {
                const active = crop === c;
                return (
                  <TouchableOpacity
                    key={c}
                    onPress={() => setCrop(c)}
                    style={[styles.segBtn, active && styles.segBtnActive]}
                  >
                    <Text style={[styles.segText, active && styles.segTextActive]}>{c}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.timeGroup}>
              {(['7D', '30D', '3M'] as TimeframeKey[]).map((tf) => {
                const active = timeframe === tf;
                return (
                  <TouchableOpacity
                    key={tf}
                    onPress={() => setTimeframe(tf)}
                    style={[styles.tfChip, active && styles.tfChipActive]}
                  >
                    <Text style={[styles.tfText, active && styles.tfTextActive]}>{tf}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Price Trend Chart Card */}
          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>{t('priceTrendTitle')}</Text>
              <View style={styles.trendPill}>
                <TrendingUp size={13} color={colors.primary} />
                <Text style={styles.trendPillText}>{crop === 'Palay' ? '+4.2%' : '+5.1%'}</Text>
              </View>
            </View>
            <PriceTrendChart data={trendData} hint={t('tapPointHint')} />
          </View>

          {/* Grade Price Comparison Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t('gradeComparisonTitle')}</Text>
            <View style={styles.gradeGrid}>
              {gradeCards.map((item) => {
                const accent =
                  item.grade === 'Grade A'
                    ? { bg: colors.primarySoft, text: colors.primary, border: '#C5DEC0' }
                    : item.grade === 'Grade B'
                    ? { bg: colors.amberSoft, text: colors.amberText, border: '#E8BC83' }
                    : { bg: colors.redSoft, text: colors.redText, border: '#E5B0A8' };

                return (
                  <View
                    key={item.grade}
                    style={[
                      styles.gradeBox,
                      { backgroundColor: accent.bg, borderColor: accent.border },
                    ]}
                  >
                    <Text style={[styles.gradeLabel, { color: accent.text }]}>{item.grade}</Text>
                    <Text style={styles.gradeAvg}>{item.avg}</Text>
                    <Text style={styles.gradeSub}>
                      {language === 'tl' ? item.subTl : item.subEn}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>

          {/* AI Selling Insight Card */}
          <View style={styles.insightCard}>
            <View style={styles.insightHeader}>
              <View style={styles.insightIcon}>
                <Sparkles size={16} color={colors.white} />
              </View>
              <Text style={styles.insightTitle}>{t('aiInsightTitle')}</Text>
            </View>
            <Text style={styles.insightBody}>{insightText}</Text>
          </View>

          {/* Local Market Price Table */}
          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <View style={styles.marketHeaderLeft}>
                <MapPin size={16} color={colors.primary} />
                <Text style={styles.cardTitle}>{t('localMarketsTitle')}</Text>
              </View>
            </View>

            <View style={styles.tableHead}>
              <Text style={[styles.thText, { flex: 1.5 }]}>{t('marketCol')}</Text>
              <Text style={[styles.thText, { flex: 1, textAlign: 'right' }]}>{t('rangeCol')}</Text>
              <Text style={[styles.thText, { width: 54, textAlign: 'right' }]}>
                {t('updatedCol')}
              </Text>
            </View>

            {marketRows.map((row) => (
              <View key={row.market} style={styles.tableRow}>
                <View style={{ flex: 1.5, paddingRight: 8 }}>
                  <Text style={styles.marketName}>{row.market}</Text>
                  <Text style={styles.marketVariant}>{row.variant}</Text>
                </View>
                <Text style={[styles.marketPrice, { flex: 1, textAlign: 'right' }]}>
                  {row.range}
                </Text>
                <Text style={[styles.marketDate, { width: 54, textAlign: 'right' }]}>
                  {row.date}
                </Text>
              </View>
            ))}

            <Text style={styles.disclaimer}>{t('priceDisclaimer')}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  scrollContent: { alignItems: 'center', padding: 16, paddingBottom: 110 },
  shell: { width: '100%', maxWidth: 520, gap: 14 },
  heading: { fontSize: 22, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 12, fontWeight: '600', color: colors.muted, marginTop: -8 },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  segmented: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 4,
    flex: 1,
  },
  segBtn: {
    flex: 1,
    minHeight: 40,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segBtnActive: { backgroundColor: colors.primary },
  segText: { fontSize: 14, fontWeight: '700', color: colors.muted },
  segTextActive: { color: colors.white },
  timeGroup: { flexDirection: 'row', gap: 6 },
  tfChip: {
    minWidth: 44,
    minHeight: 40,
    borderRadius: 10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  tfChipActive: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  tfText: { fontSize: 12, fontWeight: '700', color: colors.muted },
  tfTextActive: { color: colors.primary, fontWeight: '800' },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 16,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  marketHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  cardTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
  trendPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.sageSoft,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  trendPillText: { fontSize: 12, fontWeight: '800', color: colors.primary },
  gradeGrid: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  gradeBox: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    alignItems: 'center',
  },
  gradeLabel: { fontSize: 12, fontWeight: '800' },
  gradeAvg: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 4 },
  gradeSub: { fontSize: 11, fontWeight: '600', color: colors.muted, marginTop: 2, textAlign: 'center' },
  insightCard: {
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: '#C5DEC0',
    borderRadius: radius.card,
    padding: 16,
  },
  insightHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  insightIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  insightTitle: { fontSize: 14, fontWeight: '800', color: colors.primary },
  insightBody: { fontSize: 13, color: colors.text, lineHeight: 20, fontWeight: '500' },
  tableHead: {
    flexDirection: 'row',
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  thText: { fontSize: 11, fontWeight: '800', color: colors.muted, textTransform: 'uppercase' },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: colors.canvas,
  },
  marketName: { fontSize: 13, fontWeight: '700', color: colors.text },
  marketVariant: { fontSize: 11, color: colors.muted, marginTop: 1 },
  marketPrice: { fontSize: 13, fontWeight: '800', color: colors.primary },
  marketDate: { fontSize: 11, fontWeight: '600', color: colors.muted },
  disclaimer: {
    marginTop: 10,
    fontSize: 11,
    fontStyle: 'italic',
    color: colors.muted,
  },
});
