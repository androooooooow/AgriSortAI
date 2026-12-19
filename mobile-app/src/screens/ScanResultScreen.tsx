import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Tag,
  MessageCircle,
  BookmarkCheck,
  Calculator,
  Info,
} from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { colors, radius } from '../theme/colors';
import { useResponsiveLayout } from '../utils/responsive';
import { GradeBadge, GrainThumbnail, SyncBadge } from '../components/Badges';
import { OfflineBanner } from '../components/OfflineBanner';

type Props = NativeStackScreenProps<RootStackParamList, 'ScanResult'>;

export const ScanResultScreen: React.FC<Props> = ({ route, navigation }) => {
  const { scan, alreadySaved = false } = route.params;
  const { saveScan, isOffline, injectHarvestContextToChat, language, t } = useApp();
  const { horizontalPadding, contentMaxWidth } = useResponsiveLayout();

  const [saved, setSaved] = useState(alreadySaved);
  const [unit, setUnit] = useState<'kg' | 'sacks'>('sacks');
  const [qtyText, setQtyText] = useState('10');

  const qty = parseFloat(qtyText) || 0;
  const totalKg = unit === 'sacks' ? qty * 50 : qty;
  const minTotal = totalKg * scan.minPricePerKg;
  const maxTotal = totalKg * scan.maxPricePerKg;

  const isReady = scan.readyStatus === 'Ready to Sell';
  const isUrgent = scan.readyStatus === 'Urgent Action';

  const progressPct = Math.max(8, Math.min(100, Math.round((scan.shelfLifeDays / scan.maxSafeDays) * 100)));
  const barColor = isUrgent ? colors.red : !isReady ? colors.amber : colors.primary;

  const handleSave = () => {
    saveScan({
      ...scan,
      syncStatus: isOffline ? 'Pending Sync' : 'Synced',
    });
    setSaved(true);
  };

  const handleAskChatbot = () => {
    injectHarvestContextToChat(scan);
    navigation.navigate('MainTabs', { screen: 'ChatTab' });
  };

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
          {/* Top Navigation Bar */}
          <View style={styles.topRow}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <ArrowLeft size={20} color={colors.text} />
            </TouchableOpacity>
            <Text style={styles.topTitle}>{t('resultTitle')}</Text>
            <SyncBadge status={saved ? (isOffline ? 'Pending Sync' : scan.syncStatus) : (isOffline ? 'Pending Sync' : 'Synced')} />
          </View>

          <OfflineBanner />

          {/* Summary Header Card */}
          <View style={styles.card}>
            <View style={styles.summaryRow}>
              <GrainThumbnail
                crop={scan.crop}
                accent={scan.photoAccent}
                uri={scan.photoUri}
                size={76}
              />
              <View style={styles.summaryInfo}>
                <View style={styles.gradeLine}>
                  <GradeBadge grade={scan.grade} large />
                  <View style={styles.confPill}>
                    <Text style={styles.confText}>
                      {t('confidence')}: {scan.confidence}%
                    </Text>
                  </View>
                </View>
                <Text style={styles.cropHeading}>{scan.variant}</Text>
                <Text style={styles.cropSub}>
                  {scan.condition} · {scan.scannedAt}
                </Text>
              </View>
            </View>

            {/* Ready-to-Sell Verdict Banner */}
            <View
              style={[
                styles.verdictBanner,
                isReady
                  ? styles.verdictGreen
                  : isUrgent
                  ? styles.verdictRed
                  : styles.verdictAmber,
              ]}
            >
              {isReady ? (
                <CheckCircle2 size={22} color={colors.white} />
              ) : (
                <AlertTriangle size={22} color={isUrgent ? colors.white : colors.amberText} />
              )}
              <Text
                style={[
                  styles.verdictText,
                  { color: isReady || isUrgent ? colors.white : colors.amberText },
                ]}
              >
                {language === 'tl' ? scan.verdictTl : scan.verdictEn}
              </Text>
            </View>
          </View>

          {/* Shelf-Life Prediction Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Clock size={18} color={barColor} />
              <Text style={styles.cardTitle}>{t('shelfLifeTitle')}</Text>
            </View>

            <Text style={[styles.shelfLifeHeadline, { color: isUrgent ? colors.redText : colors.text }]}>
              {t('estShelfLife')}: {language === 'tl' ? scan.shelfLifeRangeTl : scan.shelfLifeRangeEn}
            </Text>

            {/* Visual Countdown Bar */}
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${progressPct}%`, backgroundColor: barColor }]} />
            </View>
            <View style={styles.barLabels}>
              <Text style={styles.barLabelMuted}>0d</Text>
              <Text style={[styles.barLabelStrong, { color: barColor }]}>
                ~{scan.shelfLifeDays}d {t('daysLeft')}
              </Text>
              <Text style={styles.barLabelMuted}>{scan.maxSafeDays}d max</Text>
            </View>

            <Text style={styles.riskHeading}>{t('riskFactorsTitle')}</Text>
            <View style={styles.riskList}>
              {(language === 'tl' ? scan.riskFactorsTl : scan.riskFactorsEn).map((factor) => (
                <View key={factor} style={styles.riskRow}>
                  <View style={[styles.bullet, { backgroundColor: barColor }]} />
                  <Text style={styles.riskText}>{factor}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* AI Fair-Market Price Advisor Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Tag size={18} color={colors.primary} />
              <Text style={styles.cardTitle}>{t('fairPriceTitle')}</Text>
            </View>

            <View style={styles.priceBox}>
              <Text style={styles.priceBig}>
                ₱{scan.minPricePerKg.toFixed(2)} – ₱{scan.maxPricePerKg.toFixed(2)} / kg
              </Text>
              <Text style={styles.priceMeta}>
                {t('effectiveDate')}: {scan.priceEffectiveDate} · Mangaldan, Pangasinan
              </Text>
            </View>

            {/* Total Value Calculator */}
            <View style={styles.calcBox}>
              <View style={styles.calcHeader}>
                <Calculator size={16} color={colors.primary} />
                <Text style={styles.calcTitle}>{t('valueCalcTitle')}</Text>
              </View>

              <View style={styles.unitRow}>
                <TouchableOpacity
                  onPress={() => setUnit('sacks')}
                  style={[styles.unitBtn, unit === 'sacks' && styles.unitBtnActive]}
                >
                  <Text style={[styles.unitBtnText, unit === 'sacks' && styles.unitBtnTextActive]}>
                    {t('unitSacks')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setUnit('kg')}
                  style={[styles.unitBtn, unit === 'kg' && styles.unitBtnActive]}
                >
                  <Text style={[styles.unitBtnText, unit === 'kg' && styles.unitBtnTextActive]}>
                    {t('unitKg')}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.qtyRow}>
                <TextInput
                  value={qtyText}
                  onChangeText={setQtyText}
                  keyboardType="numeric"
                  placeholder={t('enterQty')}
                  placeholderTextColor={colors.muted}
                  style={styles.qtyInput}
                />
                <Text style={styles.qtySummary}>= {totalKg.toLocaleString()} kg</Text>
              </View>

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>{t('estTotalValue')}</Text>
                <Text style={styles.totalValue}>
                  ₱{Math.round(minTotal).toLocaleString()} – ₱{Math.round(maxTotal).toLocaleString()}
                </Text>
              </View>
            </View>

            <View style={styles.disclaimerRow}>
              <Info size={14} color={colors.muted} />
              <Text style={styles.disclaimerText}>{t('priceDisclaimer')}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionsWrap}>
            <TouchableOpacity
              onPress={handleSave}
              disabled={saved}
              style={[styles.primaryActionBtn, saved && styles.savedBtn]}
              activeOpacity={0.85}
            >
              <BookmarkCheck size={20} color={colors.white} />
              <Text style={styles.primaryActionText}>
                {saved
                  ? t('savedToHistory')
                  : isOffline
                  ? t('saveHistoryOffline')
                  : t('saveHistoryOnline')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleAskChatbot}
              style={styles.secondaryActionBtn}
              activeOpacity={0.85}
            >
              <MessageCircle size={20} color={colors.primary} />
              <Text style={styles.secondaryActionText}>{t('askAiAboutHarvest')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  scrollContent: { alignItems: 'center', padding: 16, paddingBottom: 40 },
  shell: { width: '100%', maxWidth: 520, gap: 14 },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitle: { flex: 1, fontSize: 17, fontWeight: '800', color: colors.text },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 16,
  },
  summaryRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  summaryInfo: { flex: 1 },
  gradeLine: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  confPill: {
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  confText: { fontSize: 11, fontWeight: '700', color: colors.muted },
  cropHeading: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: 6 },
  cropSub: { fontSize: 12, fontWeight: '600', color: colors.muted, marginTop: 2 },
  verdictBanner: {
    marginTop: 14,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  verdictGreen: { backgroundColor: colors.primary },
  verdictAmber: {
    backgroundColor: colors.amberSoft,
    borderWidth: 1,
    borderColor: colors.amber,
  },
  verdictRed: { backgroundColor: colors.red },
  verdictText: { flex: 1, fontSize: 14, fontWeight: '800', lineHeight: 20 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  cardTitle: { fontSize: 16, fontWeight: '800', color: colors.text },
  shelfLifeHeadline: { fontSize: 15, fontWeight: '800', marginBottom: 12 },
  barTrack: {
    height: 12,
    borderRadius: 999,
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: 999 },
  barLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: 14,
  },
  barLabelMuted: { fontSize: 11, fontWeight: '600', color: colors.muted },
  barLabelStrong: { fontSize: 12, fontWeight: '800' },
  riskHeading: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.muted,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  riskList: { gap: 7 },
  riskRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  bullet: { width: 7, height: 7, borderRadius: 4, marginTop: 6 },
  riskText: { flex: 1, fontSize: 13, color: colors.text, lineHeight: 19 },
  priceBox: {
    backgroundColor: colors.primarySoft,
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  priceBig: { fontSize: 22, fontWeight: '800', color: colors.primary },
  priceMeta: { fontSize: 12, fontWeight: '600', color: colors.primary, marginTop: 4 },
  calcBox: {
    backgroundColor: colors.canvas,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  calcHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  calcTitle: { fontSize: 13, fontWeight: '800', color: colors.text },
  unitRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  unitBtn: {
    flex: 1,
    minHeight: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unitBtnActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  unitBtnText: { fontSize: 12, fontWeight: '700', color: colors.text },
  unitBtnTextActive: { color: colors.white },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyInput: {
    flex: 1,
    minHeight: 46,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  qtySummary: { fontSize: 14, fontWeight: '700', color: colors.muted },
  totalRow: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: { fontSize: 13, fontWeight: '700', color: colors.muted },
  totalValue: { fontSize: 18, fontWeight: '800', color: colors.primary },
  disclaimerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },
  disclaimerText: { flex: 1, fontSize: 11, color: colors.muted, fontStyle: 'italic' },
  actionsWrap: { gap: 10 },
  primaryActionBtn: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  savedBtn: { backgroundColor: colors.sage },
  primaryActionText: { fontSize: 15, fontWeight: '800', color: colors.white },
  secondaryActionBtn: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderRadius: 14,
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  secondaryActionText: { fontSize: 15, fontWeight: '800', color: colors.primary },
});
