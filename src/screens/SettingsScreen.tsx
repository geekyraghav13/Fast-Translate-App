import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { Card } from '../components/Card';
import { Colors, Gradients, Shadows, BorderRadius } from '../constants/Colors';
import { FontSizes, FontWeights, Spacing } from '../constants/Typography';
import { SubscriptionService } from '../services/subscription';

interface SettingsScreenProps {
  isPremium: boolean;
  onShowPaywall: () => void;
  onRefreshPremiumStatus: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  isPremium,
  onShowPaywall,
  onRefreshPremiumStatus,
}) => {
  const handleManageSubscription = () => {
    if (isPremium) {
      Alert.alert(
        'Manage Subscription',
        'This would open App Store/Play Store subscription management',
        [{ text: 'OK' }]
      );
    } else {
      onShowPaywall();
    }
  };

  const handleTogglePremium = async () => {
    // For testing only - toggle premium status
    await SubscriptionService.togglePremiumForTesting();
    onRefreshPremiumStatus();
    Alert.alert('Testing', 'Premium status toggled for testing');
  };

  const handleSettingPress = (setting: string) => {
    Alert.alert(setting, `${setting} settings would open here`);
  };

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Subscription Card */}
        {isPremium ? (
          <LinearGradient
            colors={Gradients.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.premiumCard}
          >
            <View>
              <Text style={styles.premiumTitle}>
                👑 Fast Translate Pro
              </Text>
              <Text style={styles.premiumSubtitle}>Plan Active</Text>
            </View>
            <TouchableOpacity style={styles.manageButton} onPress={handleManageSubscription}>
              <Text style={styles.manageButtonText}>Manage</Text>
            </TouchableOpacity>
          </LinearGradient>
        ) : (
          <TouchableOpacity onPress={onShowPaywall}>
            <LinearGradient
              colors={Gradients.primary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.premiumCard}
            >
              <View>
                <Text style={styles.premiumTitle}>Upgrade to Pro</Text>
                <Text style={styles.premiumSubtitle}>Unlock all features</Text>
              </View>
              <TouchableOpacity style={styles.manageButton}>
                <Text style={styles.manageButtonText}>Try Free</Text>
              </TouchableOpacity>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Testing Toggle (Remove in production) */}
        <TouchableOpacity onPress={handleTogglePremium} style={styles.testingButton}>
          <Text style={styles.testingText}>Toggle Premium (Testing Only)</Text>
        </TouchableOpacity>

        {/* General Settings */}
        <Text style={styles.sectionHeader}>GENERAL</Text>
        <Card style={styles.settingsCard} padding={0}>
          <TouchableOpacity
            style={[styles.settingRow, styles.settingRowBorder]}
            onPress={() => handleSettingPress('Offline Mode')}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: Colors.iconBlue }]}>
                <FontAwesome name="globe" size={18} color={Colors.iconBlueDark} />
              </View>
              <Text style={styles.settingLabel}>Offline Mode</Text>
            </View>
            <FontAwesome name="chevron-right" size={14} color="#DDD" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => handleSettingPress('Voice Gender')}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: Colors.iconOrange }]}>
                <FontAwesome name="volume-up" size={18} color={Colors.iconOrangeDark} />
              </View>
              <Text style={styles.settingLabel}>Voice Gender</Text>
            </View>
            <View style={styles.settingRight}>
              <Text style={styles.settingValue}>Female</Text>
              <FontAwesome name="chevron-right" size={14} color="#DDD" style={styles.chevron} />
            </View>
          </TouchableOpacity>
        </Card>

        {/* App Settings */}
        <Text style={styles.sectionHeader}>APP</Text>
        <Card style={styles.settingsCard} padding={0}>
          <TouchableOpacity
            style={[styles.settingRow, styles.settingRowBorder]}
            onPress={() => handleSettingPress('Appearance')}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: Colors.iconPurple }]}>
                <FontAwesome name="paint-brush" size={18} color={Colors.iconPurpleDark} />
              </View>
              <Text style={styles.settingLabel}>Appearance</Text>
            </View>
            <View style={styles.settingRight}>
              <Text style={styles.settingValue}>Light</Text>
              <FontAwesome name="chevron-right" size={14} color="#DDD" style={styles.chevron} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => handleSettingPress('Support')}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: Colors.iconGreen }]}>
                <FontAwesome name="headphones" size={18} color={Colors.iconGreenDark} />
              </View>
              <Text style={styles.settingLabel}>Support</Text>
            </View>
            <FontAwesome name="chevron-right" size={14} color="#DDD" />
          </TouchableOpacity>
        </Card>

        {/* Version */}
        <Text style={styles.version}>Version 2.0 (Cute Edition)</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgMain,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
  },
  headerTitle: {
    fontSize: FontSizes.heading,
    fontWeight: FontWeights.black,
    color: Colors.textDark,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  premiumCard: {
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    ...Shadows.float,
  },
  premiumTitle: {
    fontSize: FontSizes.body,
    fontWeight: FontWeights.extrabold,
    color: 'white',
    marginBottom: 4,
  },
  premiumSubtitle: {
    fontSize: FontSizes.tiny,
    color: 'white',
    opacity: 0.9,
  },
  manageButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  manageButtonText: {
    fontSize: FontSizes.tiny,
    fontWeight: FontWeights.bold,
    color: 'white',
  },
  testingButton: {
    backgroundColor: '#FFF3E0',
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    marginBottom: Spacing.lg,
    alignItems: 'center',
  },
  testingText: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.bold,
    color: Colors.iconOrangeDark,
  },
  sectionHeader: {
    fontSize: FontSizes.tiny,
    fontWeight: FontWeights.extrabold,
    color: Colors.textLight,
    marginBottom: Spacing.md,
    marginLeft: Spacing.md,
  },
  settingsCard: {
    marginBottom: Spacing.xl,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: Spacing.lg,
  },
  settingRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.small,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: FontSizes.medium,
    fontWeight: FontWeights.bold,
    color: Colors.textDark,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValue: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.semibold,
    color: '#BBB',
  },
  chevron: {
    marginLeft: 5,
  },
  version: {
    textAlign: 'center',
    fontSize: FontSizes.tiny,
    fontWeight: FontWeights.bold,
    color: '#CCC',
    marginVertical: Spacing.lg,
  },
});
