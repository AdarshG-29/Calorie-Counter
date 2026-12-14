import { BorderRadius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useCalories } from '@/hooks/useCalories';
import { getFormattedTime } from '@/utils/dates';
import { Entypo, Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';
import CustomText from '../customText/CustomText';

export default function FoodItemsList() {
    const { entries, removeFood } = useCalories();
    const styles = useStyles();

    if (entries.length === 0) {
        return (
            <View style={styles.emptyListContainer}>
                <Entypo name="add-to-list" size={24} style={styles.icon} />
                <CustomText typography="labelLg" textColor="onSurfaceVariant">
                    Add food entries
                </CustomText>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            {entries.map((entry, index) => (
                <View key={entry.id} style={[styles.listItem, index === entries.length - 1 && styles.lastListItem]}>
                    <View style={styles.itemNameContainer}>
                        <CustomText typography="labelLg">{entry.name}</CustomText>
                        <CustomText typography="monoSm" textColor="onSurfaceVariant">{getFormattedTime(entry.created_at)}</CustomText>
                    </View>
                    <Pressable onPress={() => removeFood(entry.id)}>
                        <Ionicons name="close" size={20} style={styles.icon} />
                    </Pressable>
                </View>
            ))}
        </View>
    );
}

const useStyles = () => {
    const theme = useTheme();
    return StyleSheet.create({
        container: {
            marginVertical: Spacing.three,
            borderWidth: 1,
            borderColor: theme.outlineVariant,
            borderRadius: BorderRadius.medium,
            backgroundColor: theme.surfaceContainer,
        },
        listItem: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: Spacing.three,
            borderBottomWidth: 1,
            borderBottomColor: theme.outlineVariant,
        },
        lastListItem: {
            borderBottomWidth: 0,
        },
        icon: {
            color: theme.onSurfaceVariant,
        },
        itemNameContainer: {
            gap: Spacing.one,
        },
        emptyListContainer: {
            flexDirection: 'row',
            justifyContent: 'center',
            marginTop: Spacing.four,
            gap: Spacing.two,
            alignItems: 'center',
        }
    });
};
