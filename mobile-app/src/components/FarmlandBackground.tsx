import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FARMLAND_IMAGE = require('../../assets/farmland-bg.jpg');

interface FarmlandBackgroundProps {
  children: React.ReactNode;
  scrimOpacity?: number;
}

export const FarmlandBackground: React.FC<FarmlandBackgroundProps> = ({
  children,
  scrimOpacity = 0.36,
}) => {
  return (
    <ImageBackground source={FARMLAND_IMAGE} resizeMode="cover" style={styles.bg}>
      {/* Top soft warm glow + subtle bottom forest depth for legible text & cards */}
      <View
        style={[
          styles.scrimTop,
          { backgroundColor: `rgba(245, 242, 235, ${scrimOpacity})` },
        ]}
        pointerEvents="none"
      />
      <View style={styles.scrimBottom} pointerEvents="none" />
      <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
        {children}
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: '#2D5A27',
  },
  scrimTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  scrimBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '48%',
    backgroundColor: 'rgba(24, 46, 21, 0.34)',
  },
  safe: {
    flex: 1,
  },
});
