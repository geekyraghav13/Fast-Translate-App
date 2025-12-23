import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { Colors, Gradients, Shadows, BorderRadius } from '../constants/Colors';
import { FontSizes, FontWeights } from '../constants/Typography';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'solid' | 'gradient';
  icon?: keyof typeof FontAwesome.glyphMap;
  disabled?: boolean;
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'solid',
  icon,
  disabled = false,
  style,
}) => {
  const content = (
    <>
      <Text style={styles.buttonText}>{title}</Text>
      {icon && <FontAwesome name={icon} size={18} color="white" style={styles.icon} />}
    </>
  );

  if (variant === 'gradient') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        style={[styles.buttonContainer, style]}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={Gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.gradientButton, disabled && styles.disabled]}
        >
          {content}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[styles.solidButton, disabled && styles.disabled, style]}
      activeOpacity={0.8}
    >
      {content}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    width: '100%',
  },
  solidButton: {
    backgroundColor: Colors.textDark,
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: BorderRadius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.cute,
  },
  gradientButton: {
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: BorderRadius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.float,
  },
  buttonText: {
    color: 'white',
    fontSize: FontSizes.body,
    fontWeight: FontWeights.extrabold,
  },
  icon: {
    marginLeft: 10,
  },
  disabled: {
    opacity: 0.5,
  },
});
