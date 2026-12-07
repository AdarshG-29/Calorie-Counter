import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import GeminiIcon from "../../assets/GeminiIcon";
import { getTodayDate } from "../../utils/dates";
import CustomText from "../customText/CustomText";
import Navbar from "./Navbar";

export default function Header() {
    const styles = useStyles();
    const onPress = () => {
        //TODO: navigate to ask gemini screen
    }
    return (
        <SafeAreaView>
            <View style={styles.container}>
                <View style={styles.headerContainer}>
                    <View>
                        <CustomText typography="displayLg">Calorie Log</CustomText>
                        <CustomText typography="labelLg">{getTodayDate()}</CustomText>
                    </View>
                    <Pressable
                        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
                        onPress={onPress}
                    >
                        <GeminiIcon size={24} color="primary" />
                        <CustomText typography="titleLg" textColor="primary">Ask AI</CustomText>
                    </Pressable>
                </View>
            </View>
            <Navbar />
        </SafeAreaView>
    );
}

const useStyles = () => {
    const colors = useTheme();
    return StyleSheet.create({
        container: {
            padding: Spacing.three,
        },
        headerContainer: {
            flexDirection: 'row',
            justifyContent: "space-between",
            alignItems: 'center',
        },
        button: {
            borderRadius: 8,
            flexDirection: 'row',
            gap: Spacing.half,
            alignItems: 'center',
            height: Spacing.five,
            paddingHorizontal: Spacing.one,
        },
        buttonPressed: {
            backgroundColor: colors.surfaceBright,
        }
    });
}