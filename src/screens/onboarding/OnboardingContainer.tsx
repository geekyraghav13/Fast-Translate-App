import React, { useRef, useState } from 'react';
import { View, Dimensions, FlatList, ViewToken } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { OnboardingScreen1 } from './OnboardingScreen1';
import { OnboardingScreen2 } from './OnboardingScreen2';
import { OnboardingScreen3 } from './OnboardingScreen3';
import { OnboardingScreen4 } from './OnboardingScreen4';
import { OnboardingScreen5 } from './OnboardingScreen5';

const { width } = Dimensions.get('window');

interface OnboardingContainerProps {
  onComplete: (navigation: any) => void;
}

export const OnboardingContainer: React.FC<OnboardingContainerProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const navigation = useNavigation();

  const handleNext = () => {
    console.log('[OnboardingContainer] Current index:', currentIndex);
    if (currentIndex < 4) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      console.log('[OnboardingContainer] Calling onComplete with navigation');
      onComplete(navigation);
    }
  };

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setCurrentIndex(viewableItems[0].index || 0);
      }
    }
  ).current;

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  const screens = [
    { id: '1', component: <OnboardingScreen1 onNext={handleNext} /> },
    { id: '2', component: <OnboardingScreen2 onNext={handleNext} /> },
    { id: '3', component: <OnboardingScreen3 onNext={handleNext} /> },
    { id: '4', component: <OnboardingScreen4 onNext={handleNext} /> },
    { id: '5', component: <OnboardingScreen5 onNext={handleNext} /> },
  ];

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        ref={flatListRef}
        data={screens}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ width }}>{item.component}</View>
        )}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
      />
    </View>
  );
};
