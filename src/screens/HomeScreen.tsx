import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { Card } from '../components/Card';
import { Colors, Gradients, Shadows, BorderRadius } from '../constants/Colors';
import { FontSizes, FontWeights, Spacing } from '../constants/Typography';

interface HomeScreenProps {
  isPremium: boolean;
  sourceLanguage: string;
  targetLanguage: string;
  onShowPaywall: () => void;
  onLanguageSelect: (type: 'source' | 'target') => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  isPremium,
  sourceLanguage,
  targetLanguage,
  onShowPaywall,
  onLanguageSelect,
}) => {
  const [text, setText] = useState('');

  const handleSwapLanguages = () => {
    // TODO: Implement language swap logic
    Alert.alert('Swap Languages', 'This will swap source and target languages');
  };

  const handleTranslate = () => {
    if (!text.trim()) {
      Alert.alert('Empty Text', 'Please enter some text to translate');
      return;
    }
    // TODO: Implement translation API call
    Alert.alert('Translation', 'Translation feature - to be implemented with API');
  };

  const handleLockedFeature = (feature: string) => {
    if (!isPremium) {
      onShowPaywall();
    }
  };

  return (
    <View style={styles.container}>

      {/* App Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <LinearGradient
            colors={Gradients.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoIcon}
          >
            <Text style={styles.logoEmoji}>⚡️</Text>
          </LinearGradient>
          <Text style={styles.appName}>Fast Translate</Text>
        </View>
        <TouchableOpacity style={styles.giftButton}>
          <FontAwesome name="gift" size={16} color={Colors.accentPop} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Language Selector */}
        <View style={styles.languageSelector}>
          <TouchableOpacity
            style={styles.languageButton}
            onPress={() => onLanguageSelect('source')}
          >
            <Text style={styles.languageText}>{sourceLanguage}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.swapButton} onPress={handleSwapLanguages}>
            <FontAwesome name="exchange" size={16} color={Colors.textSoft} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.languageButton}
            onPress={() => onLanguageSelect('target')}
          >
            <Text style={[styles.languageText, styles.targetLanguage]}>{targetLanguage}</Text>
          </TouchableOpacity>
        </View>

        {/* Translation Input Card */}
        <Card style={styles.translationCard}>
          <TextInput
            style={styles.textInput}
            placeholder="Type here..."
            placeholderTextColor={Colors.textSoft}
            value={text}
            onChangeText={setText}
            multiline
            textAlignVertical="top"
          />
          <View style={styles.translateButtonContainer}>
            <TouchableOpacity onPress={handleTranslate}>
              <LinearGradient
                colors={Gradients.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.translateButton}
              >
                <FontAwesome name="arrow-right" size={20} color="white" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Locked Features Section */}
        <View style={styles.lockedSection}>
          <Text style={styles.sectionHeader}>LOCKED FEATURES</Text>
          <View style={styles.lockedFeatures}>
            {/* Voice Feature */}
            <TouchableOpacity
              style={[styles.featureCard, !isPremium && styles.lockedCard]}
              onPress={() => handleLockedFeature('voice')}
            >
              {!isPremium && (
                <View style={styles.lockBadge}>
                  <FontAwesome name="lock" size={10} color={Colors.textDark} />
                </View>
              )}
              <LinearGradient
                colors={Gradients.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.featureIconGradient}
              >
                <FontAwesome name="microphone" size={28} color="white" />
              </LinearGradient>
              <Text style={styles.featureLabel}>Voice</Text>
            </TouchableOpacity>

            {/* Camera Feature */}
            <TouchableOpacity
              style={[styles.featureCard, !isPremium && styles.lockedCard]}
              onPress={() => handleLockedFeature('camera')}
            >
              {!isPremium && (
                <View style={styles.lockBadge}>
                  <FontAwesome name="lock" size={10} color={Colors.textDark} />
                </View>
              )}
              <LinearGradient
                colors={Gradients.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.featureIconGradient}
              >
                <FontAwesome name="camera" size={28} color="white" />
              </LinearGradient>
              <Text style={styles.featureLabel}>Camera</Text>
            </TouchableOpacity>
          </View>
        </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoEmoji: {
    fontSize: 16,
  },
  appName: {
    fontSize: FontSizes.large,
    fontWeight: FontWeights.extrabold,
    color: Colors.textDark,
  },
  giftButton: {
    backgroundColor: 'white',
    padding: 8,
    borderRadius: 50,
    ...Shadows.soft,
  },
  content: {
    flex: 1,
  },
  languageSelector: {
    marginHorizontal: Spacing.lg,
    marginVertical: Spacing.lg,
    backgroundColor: 'white',
    borderRadius: BorderRadius.pill,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 8,
    ...Shadows.cute,
  },
  languageButton: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  languageText: {
    fontSize: FontSizes.medium,
    fontWeight: FontWeights.extrabold,
    color: Colors.textDark,
  },
  targetLanguage: {
    color: Colors.activeColor,
  },
  swapButton: {
    width: 40,
    height: 40,
    backgroundColor: Colors.border,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  translationCard: {
    marginHorizontal: Spacing.lg,
    height: 250,
  },
  textInput: {
    flex: 1,
    fontSize: FontSizes.large,
    fontWeight: FontWeights.bold,
    color: Colors.textSoft,
    padding: 0,
  },
  translateButtonContainer: {
    alignItems: 'flex-end',
  },
  translateButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.cute,
  },
  lockedSection: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },
  sectionHeader: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.extrabold,
    color: Colors.textSoft,
    letterSpacing: 0.5,
    marginBottom: Spacing.md,
  },
  lockedFeatures: {
    flexDirection: 'row',
    gap: 15,
  },
  featureCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: Spacing.lg,
    borderRadius: BorderRadius.medium,
    alignItems: 'center',
    position: 'relative',
  },
  lockedCard: {
    opacity: 0.7,
  },
  lockBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#EEE',
    padding: 5,
    borderRadius: 50,
  },
  featureIconGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  featureLabel: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.bold,
    color: Colors.textDark,
  },
});
