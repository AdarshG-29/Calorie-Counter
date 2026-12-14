import { ComponentRef, useEffect, useRef } from 'react';
import { Keyboard, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AddFoodItems from '@/components/addFoodItems/AddFoodItems';
import FoodItemsList from '@/components/foodItemsList/FoodItemsList';
import { GenerateCalories } from '@/components/generateCalories/GenerateCalories';
import ShowCaloriesBreakdown from '@/components/showCaloriesBreakdown/ShowCaloriesBreakdown';
import { BorderRadius, BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useGemini } from '@/hooks/useGemini';
import { nutritionResultBreakdown } from '@/utils/helper';

const DailyCalorieLog = () => {
  const { res: geminiResponse, isLoading, fetchGeminiResponse, error } = useGemini();
  const styles = useStyles();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  useEffect(() => {
    if (geminiResponse) {
      scrollRef.current?.scrollToEnd({ animated: true });
    }
  }, [geminiResponse]);

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['bottom', 'left', 'right']}
      onStartShouldSetResponder={() => {
        Keyboard.dismiss();
        return false;
      }}
    >
      <ScrollView
        ref={scrollRef}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      >
        <AddFoodItems />
        <FoodItemsList />
        <ShowCaloriesBreakdown
          geminiResult={nutritionResultBreakdown(geminiResponse)}
          error={error}
          isLoading={isLoading}
        />
      </ScrollView>
      <GenerateCalories
        isLoading={isLoading}
        onCalculate={fetchGeminiResponse}
      />
    </SafeAreaView>
  )
}

const useStyles = () => {
  const theme = useTheme();
  return StyleSheet.create({
    root: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
      paddingHorizontal: Spacing.four,
      paddingBottom: BottomTabInset + Spacing.four,
      maxWidth: MaxContentWidth,
    },
    scrollContent: {
      paddingBottom: Spacing.six + Spacing.five,
    },
    responseCard: {
      borderWidth: 1,
      borderColor: theme.outlineVariant,
      borderRadius: BorderRadius.medium,
      backgroundColor: theme.surfaceContainer,
      padding: Spacing.three,
      marginTop: Spacing.four,
    },
  });
};

export default DailyCalorieLog
