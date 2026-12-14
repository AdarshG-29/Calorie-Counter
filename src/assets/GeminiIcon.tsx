import { useTheme } from "@/hooks/use-theme";
import Svg, { Path, SvgProps } from "react-native-svg";

type Props = SvgProps & { size?: number, color?: keyof ReturnType<typeof useTheme> | "currentColor" };

export default function GeminiIcon({ size = 16, color = "currentColor", ...props }: Props) {
    const colors = useTheme();
    const fillColor = color === "currentColor" ? "currentColor" : colors[color];
    return (
        <Svg width={size} height={size} viewBox="0 0 48 48" fill="none" {...props}>
            <Path
                fill={fillColor}
                d="M24 2.5C24 14.374 14.374 24 2.5 24C14.374 24 24 33.626 24 45.5C24 33.626 33.626 24 45.5 24C33.626 24 24 14.374 24 2.5Z"
            /> 
        </Svg>
    );
}