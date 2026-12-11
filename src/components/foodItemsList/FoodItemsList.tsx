import { BorderRadius, Spacing } from '@/constants/theme';
import { FoodEntry } from '@/db/schema';
import { useTheme } from '@/hooks/use-theme';
import { useCalories } from '@/hooks/useCalories';
import { getFormattedTime } from '@/utils/dates';
import { Entypo, Ionicons } from '@expo/vector-icons';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import CustomText from '../customText/CustomText';

export default function FoodItemsList() {
    const { entries, removeFood } = useCalories();
    const styles = useStyles();

    const renderItem = ({ item }: { item: FoodEntry }) => (
        <View style={styles.listItem}>
            <View style={styles.itemNameContainer}>
                <CustomText typography="labelLg">{item.name}</CustomText>
                <CustomText typography="monoSm" textColor="onSurfaceVariant">{getFormattedTime(item.created_at)}</CustomText>
            </View>
            <Pressable onPress={() => removeFood(item.id)}>
                <Ionicons name="close" size={20} style={styles.icon} />
            </Pressable>
        </View>
    );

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
        <FlatList
            data={entries}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            keyboardShouldPersistTaps="handled"
            style={styles.container}
        />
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
            flexGrow: 0,
            flexShrink: 1,
        },
        listItem: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: Spacing.three,
            borderBottomWidth: 1,
            borderBottomColor: theme.outlineVariant,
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
            marginTop: Spacing.six,
            gap: Spacing.two,
            alignItems: 'center',
        }
    });
};