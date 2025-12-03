import { useThemeColor } from "@/hooks/useThemeColor";
import React, { forwardRef } from "react";
import { StyleSheet, TextInput, TextInputProps } from "react-native";
import { ThemedText } from "./ThemedText";
import { ThemedView } from "./ThemedView";

export type ThemedInputProps = TextInputProps & {
    lightColor?: string;
    darkColor?: string;
    error?: string;
};

export const ThemedInput = forwardRef<TextInput, ThemedInputProps>(
    ({ style, lightColor, darkColor, error, ...rest }, ref) => {
        const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, "surface");
        const borderColor = useThemeColor({}, "border");
        const textColor = useThemeColor({}, "text");

        return (
            <ThemedView style={styles.container}>
                <TextInput
                    ref={ref}
                    style={[
                        styles.input,
                        { backgroundColor, borderColor, color: textColor },
                        style,
                    ]}
                    placeholderTextColor={useThemeColor({}, "textSecondary")}
                    {...rest}
                />
                {error &&
                    <ThemedText style={styles.error}>{error}</ThemedText>
                }
            </ThemedView>
        );
    }
);

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderRadius: 8,
        width: "100%",
        padding: 12,
        fontSize: 16,
    },
    error: {
        color: "red",
        fontSize: 12,
    },
    container: {
        width: "100%",
        gap: 0,
    }
});
