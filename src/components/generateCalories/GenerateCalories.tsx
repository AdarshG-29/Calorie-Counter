import { requestPrompt } from "@/constants/geminiConstant";
import { BorderRadius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { useCalories } from "@/hooks/useCalories";
import { Pressable, StyleSheet, View } from "react-native";
import CustomText from "../customText/CustomText";

interface GenerateCaloriesProps {
    isLoading: boolean;
    onCalculate: (text: string) => void;
}

export function GenerateCalories({ isLoading, onCalculate }: GenerateCaloriesProps) {
    const { entries } = useCalories();
    const styles = useStyles();

    const onPress = () => {
        const geminiInput: string = requestPrompt + entries.map((item) => item.name).join(' + ');
        onCalculate(geminiInput);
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
