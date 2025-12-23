import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { FontSizes, FontWeights, Spacing } from '../constants/Typography';

export const CameraScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <FontAwesome name="camera" size={80} color={Colors.activeColor} />
        <Text style={styles.title}>Camera Translation</Text>
        <Text style={styles.description}>
          Point your camera at text to translate it in real-time.
        </Text>
        <Text style={styles.note}>
          {'\n'}Camera functionality will be implemented with:{'\n'}
          • expo-camera for camera access{'\n'}
          • OCR for text detection{'\n'}
          • AR overlay for translated text
        </Text>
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xxl,
  },
  title: {
    fontSize: FontSizes.title,
    fontWeight: FontWeights.extrabold,
    color: Colors.textDark,
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  description: {
    fontSize: FontSizes.medium,
    color: Colors.textSoft,
    textAlign: 'center',
  },
  note: {
    fontSize: FontSizes.small,
    color: Colors.textLight,
    textAlign: 'center',
    marginTop: Spacing.lg,
  },
});
