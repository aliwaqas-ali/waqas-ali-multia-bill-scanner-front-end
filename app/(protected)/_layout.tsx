import { Stack } from "expo-router";

const ProtectedLayout = () => {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="home" />
            <Stack.Screen name="camera"  />
            <Stack.Screen name="settings" />
            <Stack.Screen name="setting-info" />
            <Stack.Screen name="serverCamera" />
            <Stack.Screen name="+not-found" />
        </Stack>
    )
}


export default ProtectedLayout;
