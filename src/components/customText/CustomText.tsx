import { Typography } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Text } from "react-native";

type Props = {
    children: React.ReactNode;
    style?: import("react-native").StyleProp<import("react-native").TextStyle>;
    textColor?: 'onSurface' | 'onSurfaceVariant' | 'onPrimary' | 'onPrimaryContainer' | 'onSecondaryContainer' | 'onErrorContainer' | 'inverseOnSurface' | 'inversePrimary' | 'primary';
    typography?: keyof typeof Typography;

}
export default function CustomText({ children, style, textColor, typography }: Props) {
    const colors = useTheme();
    return (
        <Text style={[
            style,
            {
                color: colors[textColor ?? 'onSurface'],
                ...Typography[typography ?? 'bodyMd']
            }]}>
            {children}
        </Text>
    );
}