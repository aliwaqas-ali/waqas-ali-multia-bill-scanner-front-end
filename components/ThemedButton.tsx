// components/ThemedButton.tsx
import { useThemeColor } from "@/hooks/useThemeColor";
import React, { ReactNode } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";

interface ThemedButtonProps extends TouchableOpacityProps {
  title: string | ReactNode;
  loading?: boolean;
}

export function ThemedButton({ title, loading, style, ...rest }: ThemedButtonProps) {
  const backgroundColor = useThemeColor({}, "primary");
  const textColor = useThemeColor({}, "text");

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor }, style]}
      disabled={loading || rest.disabled}
      activeOpacity={0.8}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, { color: "#fff" }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
});
