import React, { useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabBarProps, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, BarChart3, ScanLine, MessageCircle, Menu } from 'lucide-react-native';
import { useApp } from '../context/AppContext';
import { AuthStackParamList, RootStackParamList } from '../types';
import { colors } from '../theme/colors';
import { useResponsiveLayout } from '../utils/responsive';
import { OnboardingScreen } from '../screens/auth/OnboardingScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { SignUpScreen } from '../screens/auth/SignUpScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { AnalyticsScreen } from '../screens/AnalyticsScreen';
import { ScanScreen } from '../screens/ScanScreen';
import { ChatScreen } from '../screens/ChatScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { StorageHistoryScreen } from '../screens/StorageHistoryScreen';
import { ScanResultScreen } from '../screens/ScanResultScreen';
import { MenuSheetModal } from '../components/MenuSheetModal';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

interface FloatingTabBarProps extends BottomTabBarProps {
  onOpenMenu: () => void;
}

const FloatingTabBar: React.FC<FloatingTabBarProps> = ({
  state,
  navigation,
  onOpenMenu,
}) => {
  const { t, pendingSyncCount } = useApp();
  const { floatingNavBottomOffset, isCompact, isTablet } = useResponsiveLayout();

  const currentRouteName = state.routes[state.index]?.name;

  const navigateTab = (routeName: string) => {
    navigation.navigate(routeName);
  };

  const renderTabItem = (
    routeName: string,
    label: string,
    IconComponent: typeof Home
  ) => {
    const active = currentRouteName === routeName;
    return (
      <TouchableOpacity
        key={routeName}
        onPress={() => navigateTab(routeName)}
        style={[styles.tabItem, active && styles.tabItemActive]}
        activeOpacity={0.78}
        accessibilityRole="tab"
        accessibilityState={{ selected: active }}
      >
        <IconComponent
          size={isCompact ? 19 : 21}
          color={active ? colors.primary : colors.muted}
          strokeWidth={active ? 2.4 : 2}
        />
        <Text
          style={[
            styles.tabLabel,
            isCompact && styles.tabLabelCompact,
            active && styles.tabLabelActive,
          ]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.floatingOuter,
        {
          bottom: floatingNavBottomOffset,
          paddingHorizontal: isCompact ? 10 : 16,
        },
      ]}
    >
      <View
        style={[
          styles.floatingDock,
          { maxWidth: isTablet ? 540 : 480 },
        ]}
      >
        {renderTabItem('HomeTab', t('tabHome'), Home)}
        {renderTabItem('AnalyticsTab', t('tabAnalytics'), BarChart3)}

        {/* Prominent Center Floating Scan Button */}
        <View style={styles.centerSlot}>
          <TouchableOpacity
            onPress={() => navigateTab('ScanTab')}
            activeOpacity={0.86}
            style={[
              styles.centerFab,
              isCompact && styles.centerFabCompact,
              currentRouteName === 'ScanTab' && styles.centerFabSelected,
            ]}
            accessibilityRole="button"
            accessibilityLabel={t('tabScan')}
          >
            <ScanLine size={isCompact ? 22 : 25} color={colors.white} strokeWidth={2.4} />
            <Text style={styles.centerFabLabel}>{t('tabScan')}</Text>
          </TouchableOpacity>
        </View>

        {renderTabItem('ChatTab', t('tabChat'), MessageCircle)}

        {/* Menu Drawer Trigger */}
        <TouchableOpacity
          onPress={onOpenMenu}
          style={styles.tabItem}
          activeOpacity={0.78}
          accessibilityRole="button"
          accessibilityLabel={t('tabMenu')}
        >
          <View style={{ position: 'relative' }}>
            <Menu size={isCompact ? 19 : 21} color={colors.muted} strokeWidth={2.1} />
            {pendingSyncCount > 0 && <View style={styles.menuBadgeDot} />}
          </View>
          <Text
            style={[styles.tabLabel, isCompact && styles.tabLabelCompact]}
            numberOfLines={1}
          >
            {t('tabMenu')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const MainTabs: React.FC = () => {
  const rootNav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Tab.Navigator
        screenOptions={{ headerShown: false }}
        tabBar={(props) => (
          <FloatingTabBar {...props} onOpenMenu={() => setMenuOpen(true)} />
        )}
      >
        <Tab.Screen name="HomeTab" component={HomeScreen} />
        <Tab.Screen name="AnalyticsTab" component={AnalyticsScreen} />
        <Tab.Screen name="ScanTab" component={ScanScreen} />
        <Tab.Screen name="ChatTab" component={ChatScreen} />
      </Tab.Navigator>

      <MenuSheetModal
        visible={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigateProfile={(initialTab) =>
          rootNav.navigate('ProfileScreen', { initialTab })
        }
        onNavigateStorage={() => rootNav.navigate('StorageHistory')}
      />
    </>
  );
};

export const AppNavigator: React.FC = () => {
  const { hasCompletedOnboarding, isAuthenticated } = useApp();

  if (!hasCompletedOnboarding) {
    return <OnboardingScreen />;
  }

  return (
    <NavigationContainer>
      {!isAuthenticated ? (
        <AuthStack.Navigator screenOptions={{ headerShown: false }}>
          <AuthStack.Screen name="Login" component={LoginScreen} />
          <AuthStack.Screen name="SignUp" component={SignUpScreen} />
        </AuthStack.Navigator>
      ) : (
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
          <RootStack.Screen name="MainTabs" component={MainTabs} />
          <RootStack.Screen name="ScanResult" component={ScanResultScreen} />
          <RootStack.Screen name="ProfileScreen" component={ProfileScreen} />
          <RootStack.Screen name="StorageHistory" component={StorageHistoryScreen} />
        </RootStack.Navigator>
      )}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  floatingOuter: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  floatingDock: {
    width: '100%',
    height: 68,
    borderRadius: 28,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 6,
    ...Platform.select({
      ios: {
        shadowColor: '#1E261E',
        shadowOpacity: 0.14,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
      },
      android: {
        elevation: 12,
      },
      default: {
        shadowColor: '#1E261E',
        shadowOpacity: 0.14,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
      },
    }),
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: 20,
    paddingHorizontal: 2,
    gap: 3,
  },
  tabItemActive: {
    backgroundColor: colors.primarySoft,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.muted,
  },
  tabLabelCompact: {
    fontSize: 10,
  },
  tabLabelActive: {
    color: colors.primary,
    fontWeight: '800',
  },
  centerSlot: {
    width: 72,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -26,
  },
  centerFab: {
    width: 64,
    height: 64,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: colors.canvas,
    shadowColor: colors.primary,
    shadowOpacity: 0.34,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 10,
  },
  centerFabCompact: {
    width: 58,
    height: 58,
    borderRadius: 20,
  },
  centerFabSelected: {
    backgroundColor: colors.primaryDark,
    transform: [{ scale: 1.04 }],
  },
  centerFabLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.white,
    marginTop: 2,
  },
  menuBadgeDot: {
    position: 'absolute',
    top: -2,
    right: -4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.amber,
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
});
