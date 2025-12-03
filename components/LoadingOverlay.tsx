import { useThemeColor } from "@/hooks/useThemeColor";
import { BlurView } from "expo-blur";
import React, { useEffect, useRef } from "react";
import {
    ActivityIndicator,
    Animated,
    StyleSheet,
    Text,
} from "react-native";

interface LoadingOverlayProps {
    visible: boolean;
    message?: string; // optional loading message
}

export function LoadingOverlay({ visible, message }: LoadingOverlayProps) {
    const overlayBg = useThemeColor({}, "background");
    const spinnerColor = useThemeColor({}, "primary");
    const textColor = useThemeColor({}, "text");

    // Fade animation
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: visible ? 1 : 0,
            duration: 300,
            useNativeDriver: true,
        }).start();
    }, [visible]);

    if (!visible) return null;

    return (
        <Animated.View
            style={[
                styles.overlay,
                {
                    opacity: fadeAnim,
                },
            ]}
        >
            {/* Blur background */}
            <BlurView intensity={50} style={StyleSheet.absoluteFill} tint="dark" />

            {/* Spinner + glow */}
            <Animated.View style={styles.spinnerWrapper}>
                <ActivityIndicator size="large" color={spinnerColor} />
                {message && (
                    <Text style={[styles.message, { color: textColor }]}>{message}</Text>
                )}
            </Animated.View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
    },
    spinnerWrapper: {
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
    },
    message: {
        fontSize: 16,
        fontWeight: "500",
        marginTop: 8,
        textAlign: "center",
    },
});
