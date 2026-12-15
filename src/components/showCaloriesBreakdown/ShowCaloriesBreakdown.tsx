import { BorderRadius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { useCalories } from "@/hooks/useCalories";
import { ParsedGeminiResultType } from "@/services/types/geminiApiTypes";
import { getFormattedDate } from "@/utils/dates";
import { mapResultToDbEntries } from "@/utils/helper";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import CustomText from "../customText/CustomText";
import Shimmer from "../shimmer/Shimmer";

type Props = {
    geminiResult: ParsedGeminiResultType
    error: Error | null;
    isLoading: boolean;
}
export default function ShowCaloriesBreakdown({ geminiResult, error, isLoading }: Props) {
    const { entries, updateFoodEntries, selectedDate, summary } = useCalories();
    const styles = useStyles();

    useEffect(() => {
        if (geminiResult.items.length > 0) {
            updateFoodEntries(mapResultToDbEntries(geminiResult, entries));
        }
    }, [geminiResult])

    if (error) {
        return (
            <View style={styles.errorContainer}>
                <CustomText textColor="onErrorContainer" typography="labelLg">{error?.message ?? 'An unexpected error occurred'}</CustomText>
            </View>
        );
    }

    const { total_calories = 0, total_protein = 0, total_fibre = 0, entry_count = 0 } = summary || {};

    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <CustomText typography="titleMd">Today&apos;s AI Estimate, {getFormattedDate(selectedDate)}</CustomText>
                <CustomText typography="monoSm" textColor="onSecondaryContainer">Gemini</CustomText>
            </View>
            <Shimmer loading={isLoading} widths={['30%']}>
                <CustomText typography="headlineMd">{total_calories} kcal</CustomText>
            </Shimmer>
            <CustomText typography="bodySm" textColor="onSurfaceVariant">{entry_count} stored meals</CustomText>
            <View style={styles.cardContainer}>
                <View style={styles.card}>
                    <CustomText typography="bodySm" textColor="onSurfaceVariant">Protein </CustomText>
                    <Shimmer loading={isLoading} widths={['30%']}>
                        <CustomText typography="monoMd">{total_protein} g</CustomText>
                    </Shimmer>
                </View>
                <View style={styles.card}>
                    <CustomText typography="bodySm" textColor="onSurfaceVariant">Fibre </CustomText>
                    <Shimmer loading={isLoading} widths={['30%']}>
                        <CustomText typography="monoMd">{total_fibre} g</CustomText>
                    </Shimmer>
                </View>
            </View>
            {total_calories > 0 &&
                <View style={styles.itemContainer}>
                    <CustomText typography="bodySm" textColor="onSurfaceVariant">Per-meal breakdown</CustomText>
                    {
                        entries.map(entry => (
                            <View key={entry.id} style={styles.itemRow}>
                                <CustomText typography="bodySm" textColor="onSurface">{entry.name}</CustomText>
                                <Shimmer loading={isLoading} widths={[64]}>
                                    <CustomText typography="monoMd">{entry.calories ?? 0} kcal</CustomText>
                                </Shimmer>
                            </View>
                        ))
                    }
                </View>
            }
        </View>
    );
}

const useStyles = () => {
    const theme = useTheme();
    return StyleSheet.create({
        container: {
            marginVertical: Spacing.four,
            padding: Spacing.three,
            borderWidth: 1,
            borderColor: theme.outlineVariant,
            borderRadius: BorderRadius.medium,
            backgroundColor: theme.surfaceContainer,
            gap: Spacing.one,
        },
        headerContainer: {
            marginBottom: Spacing.one,
            flexDirection: 'row',
            justifyContent: 'space-between',
        },
        cardContainer: {
            marginVertical: Spacing.three,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: Spacing.three,
        },
        card: {
            padding: Spacing.two,
            borderWidth: 1,
            borderColor: theme.outlineVariant,
            borderRadius: BorderRadius.medium,
            backgroundColor: theme.background,
            gap: Spacing.half,
            flex: 1
        },
        itemContainer: {
            borderTopWidth: 1,
            borderTopColor: theme.outlineVariant,
            paddingVertical: Spacing.two,
            gap: Spacing.two,
        },
        itemRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: Spacing.three,
        },
        errorContainer: {
            marginVertical: Spacing.four,
            padding: Spacing.three,
            borderWidth: 1,
            borderColor: theme.error,
            borderRadius: BorderRadius.medium,
            backgroundColor: theme.errorContainer,
        }
    });
};
