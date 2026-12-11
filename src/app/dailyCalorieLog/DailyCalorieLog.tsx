import { ComponentRef, useEffect, useRef } from 'react';
import { Keyboard, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AddFoodItems from '@/components/addFoodItems/AddFoodItems';
import CustomText from '@/components/customText/CustomText';
import FoodItemsList from '@/components/foodItemsList/FoodItemsList';
import { GenerateCalories } from '@/components/generateCalories/GenerateCalories';
import { BorderRadius, BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useGemini } from '@/hooks/useGemini';
import { extractGeminiResponseText } from '@/utils/helper';

const DailyCalorieLog = () => {
  const { res: geminiResponse, isLoading, fetchGeminiResponse } = useGemini();
  const styles = useStyles();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  const responseText = geminiResponse ? extractGeminiResponseText(geminiResponse) : null;

  useEffect(() => {
    if (responseText) {
      scrollRef.current?.scrollToEnd({ animated: true });
    }
  }, [responseText]);

  return (
    <View
      style={styles.root}
      onStartShouldSetResponder={() => {
        Keyboard.dismiss();
        return false;
      }}
    >
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <ScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
          keyboardDismissMode="on-drag"
        >
          <AddFoodItems />
          <FoodItemsList />
          {responseText && (
            <View style={styles.responseCard}>
              <CustomText typography="bodyMd" textColor="onSurface">
                {responseText}
              </CustomText>
            </View>
          )}
        </ScrollView>
        <GenerateCalories isLoading={isLoading} onCalculate={fetchGeminiResponse} />
      </SafeAreaView>
    </View>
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
