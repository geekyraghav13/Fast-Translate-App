export type RootStackParamList = {
  Onboarding: undefined;
  Paywall: { fromLocked?: boolean };
  MainTabs: undefined;
};

export type OnboardingStackParamList = {
  Onboarding1: undefined;
  Onboarding2: undefined;
  Onboarding3: undefined;
  Onboarding4: undefined;
  Onboarding5: undefined;
};

export type MainTabParamList = {
  Text: undefined;
  Voice: undefined;
  Camera: undefined;
  Settings: undefined;
};

export interface UserState {
  isPremium: boolean;
  hasCompletedOnboarding: boolean;
  sourceLanguage: string;
  targetLanguage: string;
}

export interface TranslationMessage {
  id: string;
  original: string;
  translated: string;
  timestamp: number;
  isUser: boolean;
}
