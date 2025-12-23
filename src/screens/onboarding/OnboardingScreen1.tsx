import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../../components/Button';
import { PaginationDots } from '../../components/PaginationDots';
import { Colors } from '../../constants/Colors';
import { FontSizes, FontWeights, Spacing } from '../../constants/Typography';

interface OnboardingScreen1Props {
  onNext: () => void;
}

export const OnboardingScreen1: React.FC<OnboardingScreen1Props> = ({ onNext }) => {
  return (
    <View style={styles.container}>
      {/* Decorative blobs */}
      <View style={[styles.blob, styles.blob1]} />
      <View style={[styles.blob, styles.blob2]} />

      <View style={styles.content}>
        {/* Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.iconBox}>
            <Text style={styles.icon}>⚡️</Text>
          </View>
        </View>

        {/* Title and tagline */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Fast</Text>
          <Text style={[styles.title, styles.titleGradient]}>Translate AI</Text>
          <Text style={styles.tagline}>
            The cutest, fastest way to understand the world.
          </Text>
        </View>

        {/* Bottom section */}
        <View style={styles.bottomSection}>
          <PaginationDots total={5} active={0} />
          <View style={styles.buttonContainer}>
            <Button title="Next" onPress={onNext} variant="solid" icon="arrow-right" />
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
  blob: {
    position: 'absolute',
    borderRadius: 9999,
    opacity: 0.6,
  },
  blob1: {
    width: 200,
    height: 200,
    backgroundColor: '#A18CD1',
    top: -50,
    left: -50,
  },
  blob2: {
    width: 150,
    height: 150,
    backgroundColor: '#FBC2EB',
    bottom: 100,
    right: -30,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.xxl,
    justifyContent: 'space-between',
    zIndex: 1,
  },
  iconContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBox: {
    width: 120,
    height: 120,
    backgroundColor: 'white',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#A18CD1',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 40,
    elevation: 12,
  },
  icon: {
    fontSize: 50,
  },
  textContainer: {
    marginBottom: Spacing.xxxl,
  },
  title: {
    fontSize: FontSizes.hero,
    fontWeight: FontWeights.black,
    lineHeight: FontSizes.hero * 1.1,
    marginBottom: Spacing.md,
    color: Colors.textDark,
  },
  titleGradient: {
    color: Colors.activeColor,
  },
  tagline: {
    fontSize: FontSizes.body,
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
