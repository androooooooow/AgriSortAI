import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function useResponsiveLayout() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const isCompact = width < 360;
  const isTablet = width >= 768;
  const isLandscape = width > height;

  const horizontalPadding = isTablet ? 28 : isCompact ? 12 : 16;
  const contentMaxWidth = isTablet ? 680 : 520;
  const floatingNavBottomOffset = Math.max(insets.bottom, 12);
  const floatingNavClearance = floatingNavBottomOffset + 96;

  return {
    width,
    height,
    insets,
    isCompact,
    isTablet,
    isLandscape,
    horizontalPadding,
    contentMaxWidth,
    floatingNavBottomOffset,
    floatingNavClearance,
  };
}
