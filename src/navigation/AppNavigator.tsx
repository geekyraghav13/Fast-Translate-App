import React, { useState, useEffect, useRef } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesome } from '@expo/vector-icons';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../constants/Colors';
import { FontSizes, FontWeights } from '../constants/Typography';
import { StorageService } from '../services/storage';
import { SubscriptionService } from '../services/subscription';

// Screens
import { OnboardingContainer } from '../screens/onboarding/OnboardingContainer';
import { PaywallScreen } from '../screens/PaywallScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { VoiceScreen } from '../screens/VoiceScreen';
import { CameraScreen } from '../screens/CameraScreen';
import { SettingsScreen } from '../screens/SettingsScreen';

import type { RootStackParamList, MainTabParamList } from '../types';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

interface CustomTabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
  isPremium: boolean;
  onShowPaywall: () => void;
}

const CustomTabBar: React.FC<CustomTabBarProps> = ({
  state,
  descriptors,
  navigation,
  isPremium,
  onShowPaywall,
}) => {
  const icons: Record<string, keyof typeof FontAwesome.glyphMap> = {
    Text: 'keyboard-o',
    Voice: 'microphone',
    Camera: 'camera',
    Settings: 'cog',
  };

  const isLocked = (routeName: string) => {
    return !isPremium && (routeName === 'Voice' || routeName === 'Camera');
  };

  return (
    <View style={styles.tabBar}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label = route.name;
        const isFocused = state.index === index;
        const locked = isLocked(route.name);

        const onPress = () => {
          if (locked) {
            onShowPaywall();
            return;
          }

          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            style={styles.tabItem}
          >
            {locked && (
              <View style={styles.lockBadge}>
                <FontAwesome name="lock" size={10} color={Colors.textDark} />
              </View>
            )}
            <FontAwesome
              name={icons[label]}
              size={24}
              color={isFocused ? Colors.activeColor : Colors.textLight}
              style={[styles.tabIcon, isFocused && styles.tabIconActive]}
            />
            <Text
              style={[
                styles.tabLabel,
                isFocused && styles.tabLabelActive,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

function MainTabs({ isPremium, onShowPaywall, sourceLanguage, targetLanguage, onLanguageSelect, onRefreshPremiumStatus }: any) {
  return (
    <Tab.Navigator
      tabBar={(props) => (
        <CustomTabBar {...props} isPremium={isPremium} onShowPaywall={onShowPaywall} />
      )}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="Text">
        {(props) => (
          <HomeScreen
            {...props}
            isPremium={isPremium}
            sourceLanguage={sourceLanguage}
            targetLanguage={targetLanguage}
            onShowPaywall={onShowPaywall}
            onLanguageSelect={onLanguageSelect}
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Voice">
        {(props) => (
          <VoiceScreen
            {...props}
            sourceLanguage={sourceLanguage}
            targetLanguage={targetLanguage}
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Camera" component={CameraScreen} />
      <Tab.Screen name="Settings">
        {(props) => (
          <SettingsScreen
            {...props}
            isPremium={isPremium}
            onShowPaywall={onShowPaywall}
            onRefreshPremiumStatus={onRefreshPremiumStatus}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

// Wrapper component for Onboarding
function OnboardingWrapper({ route }: any) {
  const navigation = useNavigation<any>();
  const { onComplete } = route.params || {};

  return <OnboardingContainer onComplete={onComplete} />;
}

// Main app context provider
let appStateRef: any = null;

export const AppNavigator: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isPremium, setIsPremium] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [sourceLanguage, setSourceLanguage] = useState('English');
  const [targetLanguage, setTargetLanguage] = useState('Spanish');

  useEffect(() => {
    loadInitialState();
  }, []);

  const loadInitialState = async () => {
    try {
      console.log('[AppNavigator] Loading initial state...');
      const premium = await SubscriptionService.checkSubscriptionStatus();
      const sourceLang = await StorageService.getSourceLanguage();
      const targetLang = await StorageService.getTargetLanguage();

      console.log('[AppNavigator] Initial state loaded:', { premium });

      setIsPremium(premium);
      setSourceLanguage(sourceLang);
      setTargetLanguage(targetLang);
    } catch (error) {
      console.error('[AppNavigator] Error loading initial state:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOnboardingComplete = async (navigation: any) => {
    try {
      console.log('[AppNavigator] Onboarding completed - saving and navigating');
      await StorageService.setHasCompletedOnboarding(true);

      // Navigate to MainTabs using navigation.reset to clear the stack
      navigation.reset({
        index: 0,
        routes: [{ name: 'MainTabs' }],
      });

      // Show paywall after navigation
      setTimeout(() => {
        console.log('[AppNavigator] Opening paywall modal');
        setShowPaywall(true);
      }, 800);
    } catch (error) {
      console.error('[AppNavigator] Error completing onboarding:', error);
    }
  };

  const handlePaywallClose = () => {
    console.log('[AppNavigator] Paywall closed');
    setShowPaywall(false);
  };

  const handleSubscribe = async () => {
    try {
      console.log('[AppNavigator] Subscription completed');
      const premium = await SubscriptionService.checkSubscriptionStatus();
      setIsPremium(premium);
      setShowPaywall(false);
    } catch (error) {
      console.error('[AppNavigator] Error handling subscription:', error);
    }
  };

  const handleShowPaywall = () => {
    console.log('[AppNavigator] Showing paywall');
    setShowPaywall(true);
  };

  const handleRefreshPremiumStatus = async () => {
    try {
      const premium = await SubscriptionService.checkSubscriptionStatus();
      console.log('[AppNavigator] Premium status refreshed:', premium);
      setIsPremium(premium);
    } catch (error) {
      console.error('[AppNavigator] Error refreshing premium status:', error);
    }
  };

  const handleLanguageSelect = (type: 'source' | 'target') => {
    // TODO: Implement language selector modal
    console.log(`Select ${type} language`);
  };

  // Show loading state while checking initial data
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.activeColor} />
      </View>
    );
  }

  // Check onboarding status and determine initial route
  const checkInitialRoute = async () => {
    const completed = await StorageService.getHasCompletedOnboarding();
    return completed ? 'MainTabs' : 'Onboarding';
  };

  return (
    <>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen
          name="Onboarding"
          component={OnboardingWrapper}
          initialParams={{
            onComplete: (navigation: any) => handleOnboardingComplete(navigation)
          }}
        />
        <Stack.Screen name="MainTabs">
          {(props) => (
            <MainTabs
              {...props}
              isPremium={isPremium}
              onShowPaywall={handleShowPaywall}
              sourceLanguage={sourceLanguage}
              targetLanguage={targetLanguage}
              onLanguageSelect={handleLanguageSelect}
              onRefreshPremiumStatus={handleRefreshPremiumStatus}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>

      {/* Paywall Modal - Rendered outside of navigation stack */}
      <Modal
        visible={showPaywall}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={handlePaywallClose}
      >
        <PaywallScreen
          onClose={handlePaywallClose}
          onSubscribe={handleSubscribe}
        />
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.bgMain,
  },
  tabBar: {
    height: 90,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    paddingTop: 15,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.03,
    shadowRadius: 30,
    elevation: 6,
  },
  tabItem: {
    flexDirection: 'column',
    alignItems: 'center',
    width: 60,
    position: 'relative',
  },
  lockBadge: {
    position: 'absolute',
    top: -5,
    right: 10,
    backgroundColor: 'white',
    borderRadius: 50,
    padding: 3,
    fontSize: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  tabIcon: {
    marginBottom: 5,
  },
  tabIconActive: {
    transform: [{ translateY: -3 }],
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: FontWeights.bold,
    color: Colors.textLight,
  },
  tabLabelActive: {
    color: Colors.activeColor,
  },
});
