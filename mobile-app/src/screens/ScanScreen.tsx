import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import {
  Camera,
  Image as ImageIcon,
  Zap,
  ZapOff,
  Wheat,
  Sprout,
  CheckCircle2,
  Sparkles,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { CropType, StorageCondition } from '../types';
import { generateSimulatedScan } from '../data/mockData';
import { colors, radius } from '../theme/colors';
import { useResponsiveLayout } from '../utils/responsive';
import { OfflineBanner } from '../components/OfflineBanner';

export const ScanScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { isOffline, t } = useApp();
  const { horizontalPadding, contentMaxWidth, floatingNavClearance, height, isCompact } =
    useResponsiveLayout();
  const viewfinderHeight = Math.max(200, Math.min(300, Math.round(height * 0.31)));

  const [crop, setCrop] = useState<CropType>('Palay');
  const [condition, setCondition] = useState<StorageCondition>('Sun-Dried');
  const [flashOn, setFlashOn] = useState(false);
  const [pickedUri, setPickedUri] = useState<string | undefined>(undefined);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeStep, setAnalyzeStep] = useState(1);

  useEffect(() => {
    if (!isAnalyzing) return;
    setAnalyzeStep(1);
    const t1 = setTimeout(() => setAnalyzeStep(2), 650);
    const t2 = setTimeout(() => setAnalyzeStep(3), 1300);
    const t3 = setTimeout(() => {
      const result = generateSimulatedScan(crop, condition, isOffline, pickedUri);
      setIsAnalyzing(false);
      navigation.navigate('ScanResult', { scan: result, alreadySaved: false });
    }, 2050);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isAnalyzing, crop, condition, isOffline, pickedUri, navigation]);

  const handlePickGallery = async () => {
    try {
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.7,
      });
      if (!res.canceled && res.assets?.[0]?.uri) {
        setPickedUri(res.assets[0].uri);
      }
    } catch {
      // Fallback safely on web/emulator if picker is dismissed
    }
  };

  const conditions: { value: StorageCondition; label: string }[] = [
    { value: 'Freshly Harvested', label: t('condFresh') },
    { value: 'Sun-Dried', label: t('condDried') },
    { value: 'Stored in Sacks', label: t('condSacks') },
  ];

  // Step 2: Scanning Animation View
  if (isAnalyzing) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.analyzingWrap}>
          <View style={styles.analyzingCard}>
            <View style={styles.pulseCircle}>
              <Sparkles size={34} color={colors.primary} />
            </View>
            <ActivityIndicator size="large" color={colors.primary} style={{ marginVertical: 14 }} />
            <Text style={styles.analyzingTitle}>{t('analyzingTitle')}</Text>
            <Text style={styles.analyzingSubtitle}>{t('analyzingSubtitle')}</Text>

            <View style={styles.stepsBox}>
              {[t('analyzingStep1'), t('analyzingStep2'), t('analyzingStep3')].map((label, i) => {
                const done = analyzeStep > i;
                return (
                  <View key={label} style={styles.stepRow}>
                    <CheckCircle2
                      size={18}
                      color={done ? colors.primary : colors.border}
                    />
                    <Text style={[styles.stepText, done && styles.stepTextActive]}>{label}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }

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
          <View style={styles.headerRow}>
            <Text style={[styles.headerTitle, isCompact && { fontSize: 19 }]}>
              {t('scanHeaderTitle')}
            </Text>
            <View style={styles.headerActions}>
              <TouchableOpacity
                onPress={() => setFlashOn((prev) => !prev)}
                style={[styles.iconPill, flashOn && styles.iconPillActive]}
              >
                {flashOn ? (
                  <Zap size={16} color={colors.amberText} />
                ) : (
                  <ZapOff size={16} color={colors.muted} />
                )}
                <Text style={[styles.iconPillText, flashOn && { color: colors.amberText }]}>
                  {flashOn ? t('flashOn') : t('flashOff')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <OfflineBanner />

          {/* Simulated Live Camera Frame Overlay */}
          <View
            style={[
              styles.viewfinder,
              {
                height: viewfinderHeight,
                backgroundColor: crop === 'Palay' ? '#323A2B' : '#3C3422',
              },
            ]}
          >
            {pickedUri ? (
              <Image source={{ uri: pickedUri }} style={styles.previewImg} />
            ) : (
              <View style={styles.simulatedScene}>
                <View
                  style={[
                    styles.grainSampleOrb,
                    { backgroundColor: crop === 'Palay' ? '#C9A24B' : '#DFAB34' },
                  ]}
                >
                  {crop === 'Palay' ? (
                    <Wheat size={46} color={colors.white} />
                  ) : (
                    <Sprout size={46} color={colors.white} />
                  )}
                </View>
                <Text style={styles.sceneLabel}>
                  {crop} · {conditions.find((c) => c.value === condition)?.label}
                </Text>
              </View>
            )}

            {/* Corner Framing Guides */}
            <View style={styles.frameBox} pointerEvents="none">
              <View style={[styles.corner, styles.cornerTL]} />
              <View style={[styles.corner, styles.cornerTR]} />
              <View style={[styles.corner, styles.cornerBL]} />
              <View style={[styles.corner, styles.cornerBR]} />
            </View>

            <View style={styles.viewfinderFooter}>
              <Text style={styles.alignHint}>{t('alignGrainHint')}</Text>
            </View>
          </View>

          {/* 1-Tap Crop Type & Condition Selectors */}
          <View style={styles.controlsCard}>
            <Text style={styles.controlLabel}>{t('cropTypeLabel')}</Text>
            <View style={styles.twoColRow}>
              {(['Palay', 'Corn'] as CropType[]).map((item) => {
                const active = crop === item;
                return (
                  <TouchableOpacity
                    key={item}
                    onPress={() => setCrop(item)}
                    style={[styles.selectorBtn, active && styles.selectorBtnActive]}
                    activeOpacity={0.8}
                  >
                    {item === 'Palay' ? (
                      <Wheat size={18} color={active ? colors.white : colors.primary} />
                    ) : (
                      <Sprout size={18} color={active ? colors.white : colors.amber} />
                    )}
                    <Text style={[styles.selectorBtnText, active && styles.selectorBtnTextActive]}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={[styles.controlLabel, { marginTop: 16 }]}>{t('conditionLabel')}</Text>
            <View style={styles.condCol}>
              {conditions.map((item) => {
                const active = condition === item.value;
                return (
                  <TouchableOpacity
                    key={item.value}
                    onPress={() => setCondition(item.value)}
                    style={[styles.condChip, active && styles.condChipActive]}
                    activeOpacity={0.8}
                  >
                    <View
                      style={[
                        styles.radioOuter,
                        active && { borderColor: colors.primary },
                      ]}
                    >
                      {active && <View style={styles.radioInner} />}
                    </View>
                    <Text style={[styles.condText, active && styles.condTextActive]}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Capture + Gallery Row */}
            <View style={styles.captureRow}>
              <TouchableOpacity
                onPress={handlePickGallery}
                style={styles.galleryBtn}
                activeOpacity={0.8}
              >
                <ImageIcon size={20} color={colors.primary} />
                <Text style={styles.galleryText}>{t('gallery')}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setIsAnalyzing(true)}
                style={styles.captureBtn}
                activeOpacity={0.85}
              >
                <Camera size={22} color={colors.white} />
                <Text style={styles.captureBtnText}>{t('captureBtn')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  scrollContent: { alignItems: 'center', padding: 16, paddingBottom: 110 },
  shell: { width: '100%', maxWidth: 520 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerTitle: { fontSize: 22, fontWeight: '800', color: colors.text },
  headerActions: { flexDirection: 'row', gap: 8 },
  iconPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.pill,
  },
  iconPillActive: {
    backgroundColor: colors.amberSoft,
    borderColor: colors.amber,
  },
  iconPillText: { fontSize: 12, fontWeight: '700', color: colors.muted },
  viewfinder: {
    height: 270,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  previewImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  simulatedScene: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  grainSampleOrb: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  sceneLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.white,
    backgroundColor: 'rgba(30,38,30,0.55)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  frameBox: {
    position: 'absolute',
    top: 22,
    bottom: 46,
    left: 26,
    right: 26,
  },
  corner: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderColor: '#CBE6C4',
  },
  cornerTL: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 10 },
  cornerTR: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 10 },
  cornerBL: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 10 },
  cornerBR: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 10 },
  viewfinderFooter: {
    position: 'absolute',
    bottom: 10,
    left: 16,
    right: 16,
    backgroundColor: 'rgba(30,38,30,0.72)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  alignHint: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.white,
    textAlign: 'center',
  },
  controlsCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 16,
  },
  controlLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 8,
  },
  twoColRow: {
    flexDirection: 'row',
    gap: 10,
  },
  selectorBtn: {
    flex: 1,
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 14,
    backgroundColor: colors.canvas,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  selectorBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  selectorBtnText: { fontSize: 15, fontWeight: '800', color: colors.text },
  selectorBtnTextActive: { color: colors.white },
  condCol: { gap: 8 },
  condChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 48,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
  },
  condChipActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  condText: { fontSize: 14, fontWeight: '700', color: colors.text },
  condTextActive: { color: colors.primary },
  captureRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  galleryBtn: {
    minHeight: 56,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: '#C5DEC0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  galleryText: { fontSize: 14, fontWeight: '800', color: colors.primary },
  captureBtn: {
    flex: 1,
    minHeight: 56,
    borderRadius: 14,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  captureBtnText: { fontSize: 15, fontWeight: '800', color: colors.white },
  analyzingWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  analyzingCard: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: colors.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 26,
    alignItems: 'center',
  },
  pulseCircle: {
    width: 74,
    height: 74,
    borderRadius: 24,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  analyzingTitle: { fontSize: 19, fontWeight: '800', color: colors.text, textAlign: 'center' },
  analyzingSubtitle: {
    fontSize: 14,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
  stepsBox: {
    width: '100%',
    marginTop: 20,
    gap: 10,
    backgroundColor: colors.canvas,
    borderRadius: 14,
    padding: 14,
  },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepText: { fontSize: 13, fontWeight: '600', color: colors.muted, flex: 1 },
  stepTextActive: { color: colors.text, fontWeight: '700' },
});
