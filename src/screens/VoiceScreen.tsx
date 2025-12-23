import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { GradientText } from '../components/GradientText';
import { Colors, Gradients, Shadows, BorderRadius } from '../constants/Colors';
import { FontSizes, FontWeights, Spacing } from '../constants/Typography';

interface VoiceScreenProps {
  sourceLanguage: string;
  targetLanguage: string;
}

export const VoiceScreen: React.FC<VoiceScreenProps> = ({
  sourceLanguage,
  targetLanguage,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [activeLanguage, setActiveLanguage] = useState<'source' | 'target'>('target');

  // Mock conversation data
  const conversations = [
    { id: '1', original: 'How much is this?', translated: '¿Cuánto cuesta esto?', isUser: true },
  ];

  const handleMicPress = (lang: 'source' | 'target') => {
    setActiveLanguage(lang);
    setIsRecording(!isRecording);
    // TODO: Implement voice recording and translation
  };

  return (
    <View style={styles.container}>

      {/* Language Indicator */}
      <View style={styles.languageIndicator}>
        <View style={styles.languageChip}>
          <Text style={styles.languageChipText}>{sourceLanguage}</Text>
          <FontAwesome name="caret-right" size={14} color="#CCC" style={styles.caret} />
          <GradientText style={styles.languageChipText}>{targetLanguage}</GradientText>
        </View>
      </View>

      {/* Conversation Area */}
      <ScrollView style={styles.conversationArea} contentContainerStyle={styles.conversationContent}>
        {conversations.map((conv) => (
          <React.Fragment key={conv.id}>
            {/* Original message */}
            <View style={[styles.messageBubbleContainer, styles.leftAlign]}>
              <View style={styles.messageBubble}>
                <Text style={styles.messageText}>{conv.original}</Text>
              </View>
            </View>

            {/* Translated message */}
            <View style={[styles.messageBubbleContainer, styles.rightAlign]}>
              <LinearGradient
                colors={Gradients.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.messageBubbleGradient}
              >
                <Text style={styles.messageTextWhite}>{conv.translated}</Text>
              </LinearGradient>
            </View>
          </React.Fragment>
        ))}

        {/* Audio Waveform Visualization */}
        {isRecording && (
          <View style={styles.waveformContainer}>
            <View style={[styles.waveformBar, { height: 20, opacity: 0.5 }]} />
            <View style={[styles.waveformBar, { height: 40 }]} />
            <View style={[styles.waveformBar, { height: 50 }]} />
            <View style={[styles.waveformBar, { height: 30 }]} />
            <View style={[styles.waveformBar, { height: 20, opacity: 0.5 }]} />
          </View>
        )}
      </ScrollView>

      {/* Voice Control Panel */}
      <View style={styles.controlPanel}>
        {/* Source Language Button */}
        <TouchableOpacity
          style={styles.micContainer}
          onPress={() => handleMicPress('source')}
        >
          <View style={[styles.micButton, activeLanguage === 'source' && isRecording && styles.micButtonActive]}>
            <FontAwesome name="microphone" size={24} color={Colors.textDark} />
          </View>
          <Text style={styles.micLabel}>{sourceLanguage}</Text>
        </TouchableOpacity>

        {/* Target Language Button */}
        <TouchableOpacity
          style={styles.micContainer}
          onPress={() => handleMicPress('target')}
        >
          <LinearGradient
            colors={Gradients.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.micButtonGradient, activeLanguage === 'target' && isRecording && styles.micButtonLarge]}
          >
            <FontAwesome name="microphone" size={28} color="white" />
          </LinearGradient>
          <Text style={[styles.micLabel, styles.micLabelActive]}>{targetLanguage}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgMain,
  },
  languageIndicator: {
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  languageChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 30,
    gap: 10,
    ...Shadows.soft,
  },
  languageChipText: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.extrabold,
    color: Colors.textDark,
  },
  caret: {
    marginHorizontal: 5,
  },
  conversationArea: {
    flex: 1,
  },
  conversationContent: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  messageBubbleContainer: {
    maxWidth: '80%',
  },
  leftAlign: {
    alignSelf: 'flex-start',
  },
  rightAlign: {
    alignSelf: 'flex-end',
  },
  messageBubble: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 24,
    borderBottomLeftRadius: 4,
    ...Shadows.cute,
  },
  messageBubbleGradient: {
    padding: 18,
    borderRadius: 24,
    borderBottomRightRadius: 4,
    ...Shadows.float,
  },
  messageText: {
    fontSize: FontSizes.body,
    fontWeight: FontWeights.bold,
    color: Colors.textDark,
  },
  messageTextWhite: {
    fontSize: FontSizes.body,
    fontWeight: FontWeights.bold,
    color: 'white',
  },
  waveformContainer: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: Spacing.lg,
  },
  waveformBar: {
    width: 6,
    backgroundColor: '#A18CD1',
    borderRadius: 10,
  },
  controlPanel: {
    backgroundColor: 'white',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.xxl,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    ...Shadows.nav,
  },
  micContainer: {
    alignItems: 'center',
  },
  micButton: {
    width: 70,
    height: 70,
    backgroundColor: Colors.border,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  micButtonActive: {
    backgroundColor: Colors.activeColor,
  },
  micButtonGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    ...Shadows.float,
    borderWidth: 4,
    borderColor: 'white',
  },
  micButtonLarge: {
    transform: [{ scale: 1.1 }],
  },
  micLabel: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.extrabold,
    color: Colors.textDark,
  },
  micLabelActive: {
    color: Colors.activeColor,
  },
});
