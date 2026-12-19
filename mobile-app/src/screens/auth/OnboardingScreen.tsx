import React, { useRef, useState } from 'react';
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScanLine, Clock, TrendingUp, WifiOff, ArrowRight, Sprout } from 'lucide-react-native';
import { useApp } from '../../context/AppContext';
import { colors, radius } from '../../theme/colors';

const { width: WINDOW_WIDTH } = Dimensions.get('window');

export const OnboardingScreen: React.FC = () => {
  const { completeOnboarding, t, language, setLanguage } = useApp();
  const scrollRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideWidth, setSlideWidth] = useState(Math.min(WINDOW_WIDTH, 480));

  const slides = [
    {
      key: 'grading',
      badge: '01 / 03',
      title: t('onboarding1Title'),
      desc: t('onboarding1Desc'),
      icon: ScanLine,
      accentBg: colors.primarySoft,
      iconColor: colors.primary,
      highlight: 'Palay & Corn · Grade A / B / C',
    },
    {
      key: 'shelflife',
      badge: '02 / 03',
      title: t('onboarding2Title'),
      desc: t('onboarding2Desc'),
      icon: Clock,
      accentBg: colors.amberSoft,
      iconColor: colors.amber,
      highlight: 'Moisture Cues · Spoilage Countdown',
    },
    {
      key: 'pricing',
      badge: '03 / 03',
      title: t('onboarding3Title'),
      desc: t('onboarding3Desc'),
      icon: TrendingUp,
      accentBg: colors.sageSoft,
      iconColor: colors.primary,
      highlight: 'Mangaldan ₱/kg · Offline Ready',
    },
  ];

  const handleScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / slideWidth);
    if (idx >= 0 && idx < slides.length) {
      setActiveIndex(idx);
    }
  };

  const handleNext = () => {
    if (activeIndex < slides.length - 1) {
      const nextIdx = activeIndex + 1;
      setActiveIndex(nextIdx);
      scrollRef.current?.scrollTo({ x: nextIdx * slideWidth, animated: true });
    } else {
      completeOnboarding();
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View
        style={styles.shell}
        onLayout={(e) => {
          const w = e.nativeEvent.layout.width;
          if (w > 0) setSlideWidth(w);
        }}
      >
        {/* Top Row: Brand + Language + Skip */}
        <View style={styles.topBar}>
          <View style={styles.brandRow}>
            <View style={styles.logoBox}>
              <Sprout size={18} color={colors.white} />
            </View>
            <Text style={styles.brandName}>AgriSort AI</Text>
          </View>

          <View style={styles.topActions}>
            <TouchableOpacity
              onPress={() => setLanguage(language === 'en' ? 'tl' : 'en')}
              style={styles.langPill}
            >
              <Text style={styles.langText}>{language === 'en' ? 'EN / TL' : 'TL / EN'}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={completeOnboarding} style={styles.skipBtn}>
              <Text style={styles.skipText}>{t('skip')}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Swipeable Slides */}
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleScrollEnd}
          scrollEventThrottle={16}
          style={styles.slider}
        >
          {slides.map((slide) => {
            const Icon = slide.icon;
            return (
              <View key={slide.key} style={[styles.slide, { width: slideWidth }]}>
                <View style={styles.illustrationCard}>
                  <View style={[styles.iconCircle, { backgroundColor: slide.accentBg }]}>
                    <Icon size={46} color={slide.iconColor} />
                  </View>
                  <View style={styles.highlightChip}>
                    <WifiOff size={13} color={colors.primary} />
                    <Text style={styles.highlightText}>{slide.highlight}</Text>
                  </View>
                </View>

                <Text style={styles.badgeText}>{slide.badge}</Text>
                <Text style={styles.title}>{slide.title}</Text>
                <Text style={styles.desc}>{slide.desc}</Text>
              </View>
            );
          })}
        </ScrollView>

        {/* Pagination & Primary CTA */}
        <View style={styles.footer}>
          <View style={styles.dotsRow}>
            {slides.map((s, idx) => (
              <TouchableOpacity
                key={s.key}
                onPress={() => {
                  setActiveIndex(idx);
                  scrollRef.current?.scrollTo({ x: idx * slideWidth, animated: true });
                }}
                style={[styles.dot, idx === activeIndex && styles.dotActive]}
              />
            ))}
          </View>

          <TouchableOpacity
            onPress={handleNext}
            style={styles.nextBtn}
            activeOpacity={0.85}
          >
            <Text style={styles.nextBtnText}>
              {activeIndex === slides.length - 1 ? t('getStarted') : t('next')}
            </Text>
            <ArrowRight size={20} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.canvas,
    alignItems: 'center',
  },
  shell: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    backgroundColor: colors.canvas,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.primary,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  langPill: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  langText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  skipBtn: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  skipText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.muted,
  },
  slider: {
    flex: 1,
  },
  slide: {
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  illustrationCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    paddingVertical: 38,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 28,
  },
  iconCircle: {
    width: 104,
    height: 104,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  highlightChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
  },
  highlightText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.sage,
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    lineHeight: 32,
    marginBottom: 12,
  },
  desc: {
    fontSize: 15,
    color: colors.muted,
    lineHeight: 23,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 26,
    paddingTop: 12,
    gap: 18,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.border,
  },
  dotActive: {
    width: 28,
    backgroundColor: colors.primary,
  },
  nextBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.card,
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  nextBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.white,
  },
});
