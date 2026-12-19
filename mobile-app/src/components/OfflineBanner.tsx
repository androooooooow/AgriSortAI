import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { WifiOff } from 'lucide-react-native';
import { useApp } from '../context/AppContext';
import { colors, radius } from '../theme/colors';

export const OfflineBanner: React.FC = () => {
  const { isOffline, toggleOffline, t } = useApp();
  if (!isOffline) return null;

  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <WifiOff size={18} color={colors.amber} />
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.title}>{t('offlineBannerTitle')}</Text>
        <Text style={styles.desc}>{t('offlineBannerDesc')}</Text>
      </View>
      <TouchableOpacity
        onPress={toggleOffline}
        style={styles.pill}
        accessibilityRole="button"
        accessibilityLabel="Switch online"
      >
        <Text style={styles.pillText}>{t('online')}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.amberSoft,
    borderWidth: 1,
    borderColor: '#E8B87D',
    borderRadius: radius.card,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
    gap: 10,
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FDE8CB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.amberText,
  },
  desc: {
    fontSize: 12,
    color: colors.amberText,
    marginTop: 2,
    lineHeight: 16,
  },
  pill: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.amber,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  pillText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.amberText,
  },
});
