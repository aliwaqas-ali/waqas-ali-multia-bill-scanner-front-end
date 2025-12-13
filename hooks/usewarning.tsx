import { ThemedView } from "@/components/ThemedView";
import React, { createContext, useCallback, useContext, useState } from "react";
import { StyleSheet, Text } from "react-native";

type WarningContextType = {
  showWarning: (message: string) => void;
};

const WarningOverlayContext = createContext<WarningContextType | null>(null);

export const useWarningOverlay = () => {
  const ctx = useContext(WarningOverlayContext);
  if (!ctx)
    throw new Error(
      "useWarningOverlay must be used inside <WarningOverlayProvider>"
    );
  return ctx;
};

export const WarningOverlayProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [warning, setWarning] = useState<string | null>(null);

  const showWarning = useCallback((message: string) => {
    setWarning(message);
    setTimeout(() => setWarning(null), 3000); // auto-hide after 3 sec
  }, []);

  return (
    <WarningOverlayContext.Provider value={{ showWarning }}>
      {children}
      {warning && (
        <ThemedView style={styles.overlay}>
          <Text style={styles.text}>{warning}</Text>
        </ThemedView>
      )}
    </WarningOverlayContext.Provider>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "rgba(255,165,0,0.9)", // orange background
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    zIndex: 1000,
  },
  text: {
    color: "white",
    fontWeight: "bold",
  },
});
