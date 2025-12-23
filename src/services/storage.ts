import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  HAS_COMPLETED_ONBOARDING: '@has_completed_onboarding',
  IS_PREMIUM_USER: '@is_premium_user',
  SOURCE_LANGUAGE: '@source_language',
  TARGET_LANGUAGE: '@target_language',
};

export const StorageService = {
  async getHasCompletedOnboarding(): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(KEYS.HAS_COMPLETED_ONBOARDING);
      return value === 'true';
    } catch (error) {
      console.error('Error reading onboarding status:', error);
      return false;
    }
  },

  async setHasCompletedOnboarding(completed: boolean): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.HAS_COMPLETED_ONBOARDING, completed.toString());
    } catch (error) {
      console.error('Error saving onboarding status:', error);
    }
  },

  async getIsPremiumUser(): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(KEYS.IS_PREMIUM_USER);
      return value === 'true';
    } catch (error) {
      console.error('Error reading premium status:', error);
      return false;
    }
  },

  async setIsPremiumUser(isPremium: boolean): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.IS_PREMIUM_USER, isPremium.toString());
    } catch (error) {
      console.error('Error saving premium status:', error);
    }
  },

  async getSourceLanguage(): Promise<string> {
    try {
      const value = await AsyncStorage.getItem(KEYS.SOURCE_LANGUAGE);
      return value || 'en';
    } catch (error) {
      console.error('Error reading source language:', error);
      return 'en';
    }
  },

  async setSourceLanguage(language: string): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.SOURCE_LANGUAGE, language);
    } catch (error) {
      console.error('Error saving source language:', error);
    }
  },

  async getTargetLanguage(): Promise<string> {
    try {
      const value = await AsyncStorage.getItem(KEYS.TARGET_LANGUAGE);
      return value || 'es';
    } catch (error) {
      console.error('Error reading target language:', error);
      return 'es';
    }
  },

  async setTargetLanguage(language: string): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.TARGET_LANGUAGE, language);
    } catch (error) {
      console.error('Error saving target language:', error);
    }
  },

  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove(Object.values(KEYS));
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  },
};
