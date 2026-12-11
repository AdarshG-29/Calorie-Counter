import { BorderRadius, Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useCalories } from '@/hooks/useCalories';
import { useInput } from '@/hooks/useInput';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import CustomText from '../customText/CustomText';

export default function AddFoodItems() {
    const { entries, addFood } = useCalories();
    const { value: inputValue, handleChange: handleInputChange } = useInput();
    const styles = useStyles();

    const totalMeals = entries.length;

    const onHandleInput = (e: { nativeEvent: { text: string } }) => {
        handleInputChange(e.nativeEvent.text);
    }

    const onAddFood = () => {
        addFood(inputValue);
        handleInputChange('');
    }

    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <CustomText typography="titleLg">
                    Today&apos;s meal cart
                </CustomText>
                {totalMeals > 0 && <CustomText>{totalMeals} meals</CustomText>}
            </View>

            <View style={styles.inputContainer}>
                <TextInput
                    value={inputValue}
                    onChange={onHandleInput}
                    style={styles.input}
                    placeholder="Add meal name (e.g. boiled eggs)"
                />
                <Pressable
                    onPress={onAddFood}
                    style={styles.button}
                    disabled={!inputValue}
                >
                    <CustomText typography="labelLg">Add</CustomText>
                </Pressable>
            </View>

        </View>
    );
}

const useStyles = () => {
    const theme = useTheme();
    return StyleSheet.create({
        container: {
            gap: Spacing.three,
        },
        headerContainer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        inputContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: Spacing.two,
        },
        input: {
            ...Typography.bodyLg,
            lineHeight: 0,
            padding: Spacing.three,
            borderColor: theme.outlineVariant,
            borderWidth: 1,
            borderRadius: BorderRadius.medium,
            color: theme.onSurface,
            flex: 1,
            backgroundColor: theme.surfaceContainer,
        },
        button: {
            paddingHorizontal: Spacing.four,
            paddingVertical: Spacing.two,
            backgroundColor: theme.surfaceBright,
            borderWidth: 1,
            borderColor: theme.outlineVariant,
            borderRadius: BorderRadius.medium,
        },
    });
};