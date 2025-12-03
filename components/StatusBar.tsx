import { useThemeColor } from "@/hooks/useThemeColor";
import React from "react";
import { StatusBar, useColorScheme } from "react-native";

const ThemedStatusBar = () => {
    const theme = useColorScheme() ?? "light";
    const backgroundColor = useThemeColor({}, "surface");

    return (
        <StatusBar
            backgroundColor={backgroundColor}
            barStyle={theme === "dark" ? "light-content" : "dark-content"}
            animated
        />
    );
};

export default ThemedStatusBar;
