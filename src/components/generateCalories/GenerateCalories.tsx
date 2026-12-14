import { BorderRadius, Spacing } from "@/constants/theme";
import { FoodEntry } from "@/db/schema";
import { useTheme } from "@/hooks/use-theme";
import { useCalories } from "@/hooks/useCalories";
import { Pressable, StyleSheet, View } from "react-native";
import CustomText from "../customText/CustomText";

interface GenerateCaloriesProps {
    isLoading: boolean;
    onCalculate: (entries: FoodEntry[]) => void;
}

export function GenerateCalories({ isLoading, onCalculate }: GenerateCaloriesProps) {
    const { entries } = useCalories();
    const styles = useStyles();

    const onPress = () => {
        onCalculate(entries);
    }

    return (
        <View style={styles.stickyButtonContainer}>
            <Pressable onPress={onPress} style={styles.stickyFooterButton} disabled={entries.length === 0 || isLoading}>
                <CustomText typography="titleMd" textColor="inverseOnSurface">
                    {isLoading ? 'Calculating…' : 'Calculate Day\u2019s Calories'}
                </CustomText>
            </Pressable>
        </View>
    )
}

const useStyles = () => {
    const theme = useTheme();

    return StyleSheet.create({
        stickyButtonContainer: {
            position: 'absolute',
            bottom: Spacing.five,
            left: 0,
            right: 0,
            padding: Spacing.four,
        },
        stickyFooterButton: {
            backgroundColor: theme.primaryContainer,
            padding: Spacing.four,
            borderRadius: BorderRadius.medium,
            alignItems: 'center',
        },
    });
};
