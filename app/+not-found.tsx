import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Stack } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";

interface ServerErrorScreenProps {
  error?: string; // optional prop to show the real error
}

export default function ServerErrorScreen({ error }: ServerErrorScreenProps) {
  return (
    <>
      <Stack.Screen options={{ title: "Service Unavailable" }} />
      <ThemedView style={styles.container}>
        <ThemedText type="title">😕 Oops, we hit a snag</ThemedText>
        <ThemedText type="default" style={styles.message}>
          Our servers are having a little trouble right now. Don’t worry—it’s
          not you, it’s us. Please try again in a few minutes.
        </ThemedText>

        {error && (
          <ThemedView style={styles.errorBox}>
            <ThemedText type="default" style={styles.errorText}>
              Debug Info: {error}
            </ThemedText>
          </ThemedView>
        )}

        <ThemedText type="muted" style={styles.tip}>
          Tip: Check your internet connection just in case.
        </ThemedText>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  message: {
    marginTop: 15,
    textAlign: "center",
    lineHeight: 20,
  },
  tip: {
    marginTop: 25,
    textAlign: "center",
    fontSize: 13,
    opacity: 0.7,
  },
  errorBox: {
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#fee2e2", // light red
    borderWidth: 1,
    borderColor: "#fca5a5",
  },
  errorText: {
    color: "#b91c1c",
    fontSize: 12,
    textAlign: "center",
  },
});
