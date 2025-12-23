import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { Button } from '../components/Button';
import { Colors, Gradients, Shadows, BorderRadius } from '../constants/Colors';
import { FontSizes, FontWeights, Spacing } from '../constants/Typography';
import { SubscriptionService } from '../services/subscription';

interface PaywallScreenProps {
  onClose: () => void;
  onSubscribe: () => void;
}

export const PaywallScreen: React.FC<PaywallScreenProps> = ({ onClose, onSubscribe }) => {
  const handleSubscribe = async () => {
    try {
      const success = await SubscriptionService.purchaseSubscription();
      if (success) {
        Alert.alert(
          'Success!',
          'Welcome to Fast Translate Pro!',
          [{ text: 'OK', onPress: onSubscribe }]
        );
      } else {
        Alert.alert('Error', 'Purchase failed. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Close button */}
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <FontAwesome name="times" size={18} color="white" />
      </TouchableOpacity>

      {/* Background image */}
      <View style={styles.imageContainer}>
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1528696892704-5e1122852276?q=80&w=1000&auto=format&fit=crop' }}
          style={styles.backgroundImage}
          imageStyle={styles.imageStyle}
        />
      </View>

      {/* Content overlay */}
      <LinearGradient
        colors={['transparent', Colors.textDark]}
        style={styles.contentOverlay}
      >
        <View style={styles.content}>
          {/* Pro badge */}
          <LinearGradient
            colors={Gradients.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.badge}
          >
            <Text style={styles.badgeText}>✨ PRO ACCESS</Text>
          </LinearGradient>

          {/* Title */}
          <Text style={styles.title}>
            Unlock your{'\n'}superpowers.
          </Text>

          {/* Features list */}
          <View style={styles.featuresList}>
            <View style={styles.featureItem}>
              <FontAwesome name="check-circle" size={20} color="#FBC2EB" style={styles.checkIcon} />
              <Text style={styles.featureText}>Unlimited Voice Translate</Text>
            </View>
            <View style={styles.featureItem}>
              <FontAwesome name="check-circle" size={20} color="#FBC2EB" style={styles.checkIcon} />
              <Text style={styles.featureText}>Magic AR Camera</Text>
            </View>
            <View style={styles.featureItem}>
              <FontAwesome name="check-circle" size={20} color="#FBC2EB" style={styles.checkIcon} />
              <Text style={styles.featureText}>No Ads. Ever.</Text>
            </View>
          </View>

          {/* Pricing */}
          <View style={styles.pricingContainer}>
            <Text style={styles.price}>$9.99</Text>
            <Text style={styles.pricePeriod}> / month</Text>
          </View>

          {/* Subscribe button */}
          <Button
            title="Try Free & Subscribe"
            onPress={handleSubscribe}
            variant="gradient"
            style={styles.subscribeButton}
          />

          {/* Fine print */}
          <Text style={styles.finePrint}>Cancel anytime. Terms apply.</Text>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.textDark,
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 25,
    zIndex: 20,
    width: 32,
    height: 32,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    height: '50%',
  },
  backgroundImage: {
    flex: 1,
    opacity: 0.6,
  },
  imageStyle: {
    opacity: 0.6,
  },
  contentOverlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingTop: 100,
  },
  content: {
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.xxxl,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginBottom: 15,
    shadowColor: '#FBC2EB',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 8,
  },
  badgeText: {
    color: 'white',
    fontSize: FontSizes.tiny,
    fontWeight: FontWeights.extrabold,
  },
  title: {
    fontSize: 38,
    fontWeight: FontWeights.black,
    color: 'white',
    lineHeight: 42,
    marginBottom: Spacing.lg,
  },
  featuresList: {
    marginBottom: Spacing.xxl,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  checkIcon: {
    marginRight: 15,
  },
  featureText: {
    fontSize: FontSizes.medium,
    fontWeight: FontWeights.semibold,
    color: 'white',
  },
  pricingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'baseline',
    marginBottom: Spacing.lg,
  },
  price: {
    fontSize: 32,
    fontWeight: FontWeights.black,
    color: 'white',
  },
  pricePeriod: {
    fontSize: FontSizes.small,
    color: Colors.textLight,
  },
  subscribeButton: {
    marginBottom: 15,
    shadowColor: '#A18CD1',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 10,
  },
  finePrint: {
    textAlign: 'center',
    fontSize: FontSizes.tiny,
    color: Colors.textSoft,
  },
});
