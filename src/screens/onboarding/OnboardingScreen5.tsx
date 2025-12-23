import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Button } from '../../components/Button';
import { PaginationDots } from '../../components/PaginationDots';
import { Colors } from '../../constants/Colors';
import { FontSizes, FontWeights, Spacing } from '../../constants/Typography';

interface OnboardingScreen5Props {
  onNext: () => void;
}

export const OnboardingScreen5: React.FC<OnboardingScreen5Props> = ({ onNext }) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <Image
            source={{ uri: 'https://img.icons8.com/clouds/200/null/brain.png' }}
            style={styles.illustration}
          />
        </View>

        {/* Text content */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Smart AI.</Text>
          <Text style={styles.description}>
            Powered by advanced AI for perfect grammar and context.
          </Text>
        </View>

        {/* Bottom section */}
        <View style={styles.bottomSection}>
          <PaginationDots total={5} active={4} />
          <View style={styles.buttonContainer}>
            <Button title="Let's Go! 🚀" onPress={onNext} variant="gradient" />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgMain,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.xxl,
    justifyContent: 'space-between',
  },
  illustrationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustration: {
    width: 200,
    height: 200,
  },
  textContainer: {
    marginBottom: Spacing.xxxl,
  },
  title: {
    fontSize: FontSizes.title,
    fontWeight: FontWeights.extrabold,
    color: Colors.textDark,
    marginBottom: Spacing.md,
  },
  description: {
    fontSize: FontSizes.medium,
    color: Colors.textSoft,
    marginBottom: Spacing.xxxl,
  },
  bottomSection: {
    gap: Spacing.xxl,
  },
  buttonContainer: {
    marginBottom: Spacing.xxl,
  },
});
