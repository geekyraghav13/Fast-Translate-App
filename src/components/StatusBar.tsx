import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { FontSizes, FontWeights, Spacing } from '../constants/Typography';

export const CustomStatusBar: React.FC = () => {
  return (
    <View style={styles.statusBar}>
      <Text style={styles.time}>9:41</Text>
      <View style={styles.icons}>
        <FontAwesome name="wifi" size={14} color={Colors.textDark} style={styles.iconSpacing} />
        <FontAwesome name="battery-full" size={14} color={Colors.textDark} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  statusBar: {
    height: 44,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  time: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.bold,
    color: Colors.textDark,
  },
  icons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconSpacing: {
    marginRight: Spacing.sm,
  },
});
