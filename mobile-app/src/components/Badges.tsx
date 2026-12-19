import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Wheat, Sprout } from 'lucide-react-native';
import { CropType, GradeType, SyncStatus } from '../types';
import { colors, radius } from '../theme/colors';
import { useApp } from '../context/AppContext';

export const GradeBadge: React.FC<{ grade: GradeType; large?: boolean }> = ({ grade, large }) => {
  const palette =
    grade === 'Grade A'
      ? { bg: colors.primary, text: colors.white }
      : grade === 'Grade B'
      ? { bg: colors.amberSoft, text: colors.amberText, border: colors.amber }
      : { bg: colors.red, text: colors.white };

  return (
    <View
      style={[
        styles.badge,
        large && styles.badgeLarge,
        {
          backgroundColor: palette.bg,
          borderColor: palette.border ?? 'transparent',
          borderWidth: palette.border ? 1 : 0,
        },
      ]}
    >
      <Text style={[styles.badgeText, large && styles.badgeTextLarge, { color: palette.text }]}>
        {grade}
      </Text>
    </View>
  );
};

export const SyncBadge: React.FC<{ status: SyncStatus }> = ({ status }) => {
  const { t } = useApp();
  const isSynced = status === 'Synced';

  return (
    <View
      style={[
        styles.syncPill,
        { backgroundColor: isSynced ? colors.sageSoft : colors.amberSoft },
      ]}
    >
      <View
        style={[
          styles.dot,
          { backgroundColor: isSynced ? colors.sage : colors.amber },
        ]}
      />
      <Text
        style={[
          styles.syncText,
          { color: isSynced ? colors.primary : colors.amberText },
        ]}
      >
        {isSynced ? t('synced') : t('pendingSync')}
      </Text>
    </View>
  );
};

export const GrainThumbnail: React.FC<{
  crop: CropType;
  accent: string;
  uri?: string;
  size?: number;
}> = ({ crop, accent, uri, size = 56 }) => {
  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={{ width: size, height: size, borderRadius: 14, backgroundColor: colors.border }}
      />
    );
  }

  return (
    <View
      style={[
        styles.thumbFallback,
        { width: size, height: size, borderRadius: 14, backgroundColor: accent },
      ]}
    >
      {crop === 'Palay' ? (
        <Wheat size={Math.round(size * 0.48)} color={colors.white} />
      ) : (
        <Sprout size={Math.round(size * 0.48)} color={colors.white} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  badgeLarge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '800',
  },
  badgeTextLarge: {
    fontSize: 14,
  },
  syncPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radius.pill,
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  syncText: {
    fontSize: 11,
    fontWeight: '700',
  },
  thumbFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.35)',
  },
});
