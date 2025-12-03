import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useThemeColor } from "@/hooks/useThemeColor";
import React from "react";
import { Modal, StyleSheet, TouchableOpacity, View } from "react-native";

interface ErrorModalProps {
    visible: boolean;
    message?: string;
    details?: string | any;
    onClose: () => void;
}

export function ErrorModal({ visible, message, details, onClose }: ErrorModalProps) {
    const surface = useThemeColor({}, "surface");
    const textColor = useThemeColor({}, "text");
    const primary = useThemeColor({}, "primary");

    return (
        <Modal transparent visible={visible} animationType="fade">
            <View style={styles.overlay}>
                <ThemedView style={[styles.card, { backgroundColor: surface }]}>
                    <ThemedText type="title" style={{ color: textColor }}>
                        Error
                    </ThemedText>
                    <ThemedText style={{ color: textColor, marginTop: 8 }}>
                        {message || "Something went wrong."}
                    </ThemedText>
                    {details && (
                        <ThemedText type="muted" style={{ marginTop: 4 }}>
                            {typeof details === "string" ? details : JSON.stringify(details)}
                        </ThemedText>
                    )}
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: primary }]}
                        onPress={onClose}
                    >
                        <ThemedText style={styles.buttonText}>OK</ThemedText>
                    </TouchableOpacity>
                </ThemedView>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        alignItems: "center",
        justifyContent: "center",
    },
    card: {
        width: "80%",
        padding: 20,
        borderRadius: 12,
        alignItems: "center",
    },
    button: {
        marginTop: 16,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
    },
    buttonText: {
        color: "#fff",
        fontWeight: "600",
    },
});
