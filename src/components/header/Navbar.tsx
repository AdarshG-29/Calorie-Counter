import { navbarItems } from "@/constants/navbar";
import { BorderRadius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import CustomText from "../customText/CustomText";

export default function Navbar() {
    const [activeItem, setActiveItem] = useState(navbarItems[0]);

    const onItemPress = (item: typeof navbarItems[number]) => {
        setActiveItem(item);
    };
    const styles = useStyles();
    return (
        <View style={styles.navbarContainer}>
            {
                navbarItems.map(item => (
                    <Pressable key={item.value}
                        style={[
                            styles.navbarItem,
                            activeItem.value === item.value && styles.selectedItem
                        ]}
                        onPress={() => onItemPress(item)}>
                        <CustomText
                            typography={activeItem.value === item.value ? 'labelLg' : 'bodyMd'}>
                            {item.label}
                        </CustomText>
                    </Pressable>
                ))}
        </View>
    );
}

const useStyles = () => {
    const colors = useTheme();
    return StyleSheet.create({
        navbarContainer: {
            padding: Spacing.two,
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderWidth: 1,
            backgroundColor: colors.surfaceContainer,
            borderColor: colors.outlineVariant,
            borderRadius: BorderRadius.small,
            marginHorizontal: Spacing.three,
            marginVertical: Spacing.two,
        },
        navbarItem: {
            paddingHorizontal: Spacing.three,
            paddingVertical: Spacing.one,
        },
        selectedItem: {
            backgroundColor: colors.surfaceBright,
            borderRadius: BorderRadius.small,
        }
    })
}