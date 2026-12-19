import React, { ComponentRef, useRef, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScanLine, Clock, TrendingUp, WifiOff, ArrowRight, Sprout } from 'lucide-react-native';
import { useApp } from '../../context/AppContext';
import { colors, radius } from '../../theme/colors';
import { useResponsiveLayout } from '../../utils/responsive';
import { FarmlandBackground } from '../../components/FarmlandBackground';

export const OnboardingScreen: React.FC = () => {
  const { completeOnboarding, t, language, setLanguage } = useApp();
  const { width, isCompact, isTablet, contentMaxWidth } = useResponsiveLayout();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideWidth, setSlideWidth] = useState(Math.min(width, contentMaxWidth));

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
    if (slideWidth <= 0) return;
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
    <FarmlandBackground scrimOpacity={0.18}>
      <View style={styles.outer}>
        <View
          style={[styles.shell, { maxWidth: isTablet ? 560 : 480 }]}
          onLayout={(e) => {
            const w = e.nativeEvent.layout.width;
            if (w > 0 && Math.abs(w - slideWidth) > 1) {
              setSlideWidth(w);
            }
          }}
        >
          {/* Top Row: Brand + Language + Skip */}
          <View style={styles.topBar}>
            <View style={styles.brandPill}>
              <View style={styles.logoBox}>
                <Sprout size={17} color={colors.white} />
              </View>
              <Text style={styles.brandName}>AgriSort AI</Text>
            </View>

            <View style={styles.topActions}>
              <TouchableOpacity
                onPress={() => setLanguage(language === 'en' ? 'tl' : 'en')}
                style={styles.glassPill}
              >
                <Text style={styles.langText}>{language === 'en' ? 'EN / TL' : 'TL / EN'}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={completeOnboarding} style={styles.glassPill}>
                <Text style={styles.skipText}>{t('skip')}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Swipeable Slides positioned to showcase the farmland landscape */}
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handleScrollEnd}
            scrollEventThrottle={16}
            style={styles.slider}
            contentContainerStyle={styles.sliderContent}
          >
            {slides.map((slide) => {
              const Icon = slide.icon;
              return (
                <View key={slide.key} style={[styles.slide, { width: slideWidth }]}>
                  <View style={[styles.slideCard, isCompact && styles.slideCardCompact]}>
                    <View style={styles.cardTopRow}>
                      <View style={[styles.iconCircle, { backgroundColor: slide.accentBg }]}>
                        <Icon size={isCompact ? 30 : 34} color={slide.iconColor} />
                      </View>
                      <View style={styles.highlightChip}>
                        <WifiOff size={13} color={colors.primary} />
                        <Text style={styles.highlightText} numberOfLines={1}>
                          {slide.highlight}
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.badgeText}>{slide.badge}</Text>
                    <Text style={[styles.title, isCompact && styles.titleCompact]}>
                      {slide.title}
                    </Text>
                    <Text style={[styles.desc, isCompact && styles.descCompact]}>
                      {slide.desc}
                    </Text>
                  </View>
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

            <TouchableOpacity onPress={handleNext} style={styles.nextBtn} activeOpacity={0.88}>
              <Text style={styles.nextBtnText}>
                {activeIndex === slides.length - 1 ? t('getStarted') : t('next')}
              </Text>
              <ArrowRight size={20} color={colors.white} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </FarmlandBackground>
  );
};

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    alignItems: 'center',
  },
  shell: {
    flex: 1,
    width: '100%',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 8,
  },
  brandPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(253, 251, 247, 0.92)',
    paddingVertical: 6,
    paddingLeft: 6,
    paddingRight: 13,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(226, 220, 203, 0.9)',
  },
  logoBox: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.primary,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  glassPill: {
    backgroundColor: 'rgba(253, 251, 247, 0.92)',
    borderWidth: 1,
    borderColor: 'rgba(226, 220, 203, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.pill,
  },
  langText: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.primary,
  },
  skipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.text,
  },
  slider: {
    flex: 1,
  },
  sliderContent: {
    alignItems: 'flex-end',
  },
  slide: {
    paddingHorizontal: 18,
    paddingBottom: 14,
    justifyContent: 'flex-end',
    flex: 1,
  },
  slideCard: {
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
  slideCardCompact: {
    padding: 18,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 16,
  },
  iconCircle: {
    width: 66,
    height: 66,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightChip: {
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radius.pill,
  },
  highlightText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.text,
  },
  badgeText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: colors.sage,
    letterSpacing: 1,
    marginBottom: 6,
  },
  title: {
    fontSize: 23,
    fontWeight: '800',
    color: colors.text,
    lineHeight: 29,
    marginBottom: 8,
  },
  titleCompact: {
    fontSize: 20,
    lineHeight: 26,
  },
  desc: {
    fontSize: 14.5,
    color: colors.muted,
    lineHeight: 21,
  },
  descCompact: {
    fontSize: 13.5,
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: 18,
    paddingBottom: 18,
    paddingTop: 6,
    gap: 14,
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
    backgroundColor: 'rgba(253, 251, 247, 0.55)',
  },
  dotActive: {
    width: 30,
    backgroundColor: colors.surface,
  },
  nextBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.card,
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    shadowColor: '#1E261E',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  nextBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.white,
  },
});
