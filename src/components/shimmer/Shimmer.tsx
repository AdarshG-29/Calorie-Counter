// src/components/shimmer/Shimmer.tsx

import { BorderRadius, Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode, useEffect, useState } from 'react';
import { DimensionValue, StyleSheet, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';

const SWEEP_DURATION_MS = 1200;

const DEFAULT_LINE_WIDTHS: DimensionValue[] = ['100%', '75%', '50%','40%', '30%', '20%', '10%'];

interface ShimmerBarProps {
    width: DimensionValue;
    height: number;
}

function ShimmerBar({ width, height }: ShimmerBarProps) {
    const theme = useTheme();
    const reduceMotion = useReducedMotion();
    const [barWidth, setBarWidth] = useState(0);
    const translateX = useSharedValue(0);

    useEffect(() => {
        if (!barWidth || reduceMotion) return;

        translateX.value = -barWidth;
        translateX.value = withRepeat(
            withTiming(barWidth, { duration: SWEEP_DURATION_MS }),
            -1,      // repeat forever
            false    // don't reverse — sweep always left → right
        );
    }, [barWidth, reduceMotion, translateX]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }],
    }));

    return (
        <View
            onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}
            style={[
                styles.bar,
                {
                    width,
                    height,
                    backgroundColor: theme.surfaceContainerHigh,
                },
            ]}
        >
            {/* The moving shine — a soft vertical highlight sliding across the bar */}
            <Animated.View style={[StyleSheet.absoluteFill, animatedStyle]}>
                <LinearGradient
                    colors={['transparent', `${theme.surfaceBright}80`, 'transparent']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill}
                />
            </Animated.View>
        </View>
    );
}

export interface ShimmerProps {
    loading: boolean;
    lines?: number;
    widths?: DimensionValue[];
    lineHeight?: number;
    children?: ReactNode;
}

export default function Shimmer({
    loading,
    lines = 3,
    widths = DEFAULT_LINE_WIDTHS,
    lineHeight = Typography.bodyMd.lineHeight,
    children,
}: ShimmerProps) {
    if (!loading) {
        return <>{children}</>;
    }
    const barWidths = widths ?? DEFAULT_LINE_WIDTHS.slice(0, lines);
    return (
        <View style={styles.container}>
            {barWidths.slice(0, lines).map((width, index) => (
                <ShimmerBar key={index} width={width} height={lineHeight} />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: Spacing.two,
    },
    bar: {
        borderRadius: BorderRadius.small,
        overflow: 'hidden',
    },
});