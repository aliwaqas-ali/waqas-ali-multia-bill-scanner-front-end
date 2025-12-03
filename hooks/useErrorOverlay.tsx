import { ThemedButton } from "@/components/ThemedButton";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import React, { createContext, useCallback, useContext, useState } from "react";
import { Modal, ScrollView, StyleSheet } from "react-native";

type ErrorData = {
    title: string;
    details?: string | React.ReactNode;
};

type ErrorOverlayContextType = {
    show: (error: ErrorData) => void;
    hide: () => void;
};

const ErrorOverlayContext = createContext<ErrorOverlayContextType | null>(null);

export const useErrorOverlay = () => {
    const ctx = useContext(ErrorOverlayContext);
    if (!ctx) throw new Error("useErrorOverlay must be used inside ErrorOverlayProvider");
    return ctx;
};

export const ErrorOverlayProvider = ({ children }: { children: React.ReactNode }) => {
    const [error, setError] = useState<ErrorData | null>(null);

    const show = useCallback((data: ErrorData) => {
        setError(data);
    }, []);

    const hide = useCallback(() => {
        setError(null);
    }, []);

    return (
        <ErrorOverlayContext.Provider value={{ show, hide }}>
            {children}
            <Modal
                visible={!!error}
                transparent
                animationType="fade"
                onRequestClose={hide}
            >
                <ThemedView style={styles.overlay}>
                    <ThemedView style={styles.box}>
                        <ThemedText style={styles.title}>{error?.title}</ThemedText>
                        <ScrollView style={styles.details}>
                            {typeof error?.details === "string" || typeof error?.details === "number" ? (
                                <ThemedText>{String(error.details)}</ThemedText>
                            ) : (
                                error?.details ?? null
                            )}
                        </ScrollView>
                        <ThemedButton title="Close" onPress={hide} />
                    </ThemedView>
                </ThemedView>
            </Modal>
        </ErrorOverlayContext.Provider>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
    },
    box: {
        width: "85%",
        maxHeight: "70%",
        borderRadius: 12,
        padding: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 12,
    },
    details: {
        marginBottom: 16,
    },
});
