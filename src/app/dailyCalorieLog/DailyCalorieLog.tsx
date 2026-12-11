import { Keyboard, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AddFoodItems from '@/components/addFoodItems/AddFoodItems';
import FoodItemsList from '@/components/foodItemsList/FoodItemsList';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

const DailyCalorieLog = () => {
  // const { res: geminiResponse, isLoading, error, fetchGeminiResponse } = useGemini();
  // const { value: inputValue, handleChange: handleInputChange } = useInput();

  const styles = useStyles();

  // const onPress = () => {
  //   if (!inputValue) return;
  //   fetchGeminiResponse(inputValue);
  // };

  // const onHandleInput = (e: { nativeEvent: { text: string } }) => {
  //   handleInputChange(e.nativeEvent.text);
  // }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <AddFoodItems />
        <FoodItemsList />
        {/* <TextInput
          value={inputValue}
          onChange={onHandleInput}
          style={styles.input}
        />
        <Pressable
          onPress={onPress}
          style={styles.button}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>Enter</Text>
        </Pressable>
        <View>
          {isLoading && <Text style={styles.text}>Loading...</Text>}
          {error && <Text style={styles.text}>Error: {error.message}</Text>}
          {geminiResponse && <Text style={styles.text}>{`Response: ${extractGeminiResponseText(geminiResponse)}`}</Text>}
        </View> */}
      </SafeAreaView>
    </TouchableWithoutFeedback>
  )
}

const useStyles = () => {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      paddingHorizontal: Spacing.four,
      paddingBottom: BottomTabInset + Spacing.four,
      maxWidth: MaxContentWidth,
    },
  });
};
export default DailyCalorieLog