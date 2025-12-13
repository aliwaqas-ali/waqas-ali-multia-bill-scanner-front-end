import { LoadingOverlay } from "@/components/LoadingOverlay";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { BillsProvider } from "@/hooks/useBills";
import { useColorScheme } from "@/hooks/useColorScheme";
import { ErrorOverlayProvider } from "@/hooks/useErrorOverlay";
import { WarningOverlayProvider } from "@/hooks/usewarning";
import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

function RootNavigator() {
  const { isLoggedIn, loading, serverError } = useAuth();

  // Still verifying token
  if (loading) return <LoadingOverlay visible />;

  // Server unreachable → show not-found stack
  if (serverError) {
    return (
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="+not-found" />
      </Stack>
    );
  }

  // Normal auth-based routing
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {isLoggedIn ? (
        <Stack.Screen name="(protected)" />
      ) : (
        <Stack.Screen name="(auth)" />
      )}
    </Stack>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <WarningOverlayProvider>
      <ErrorOverlayProvider>
        <AuthProvider>
          <BillsProvider>
            <ThemeProvider
              value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
            >
              <RootNavigator />
              <StatusBar style="auto" />
            </ThemeProvider>
          </BillsProvider>
        </AuthProvider>
      </ErrorOverlayProvider>
    </WarningOverlayProvider>
  );
}
