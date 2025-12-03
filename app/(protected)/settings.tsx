import { ServerScanSetting } from "@/app-settings/ServerScan";
import { ThemedButton } from "@/components/ThemedButton";
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useAuth } from "@/hooks/useAuth";
import { useThemeColor } from '@/hooks/useThemeColor';
import { router } from 'expo-router';
import { Info } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ToggleOptionProps = {
    setting: {
        title: string
        details: string
        get: () => Promise<boolean>
        set: (value: boolean) => Promise<void>
    }
}


const Settings = () => {
    const { logout } = useAuth();
    return (
        <ThemedView style={{ flex: 1 }}>
            <SafeAreaView style={styles.container}>
                <ThemedText type="title">Settings</ThemedText>

                <ThemedView style={{ marginTop: 30, paddingHorizontal: 10, height: '80%' }}>
                    <ToggleOption setting={ServerScanSetting} />
                </ThemedView>

                <ThemedButton onPress={logout} title="logout" style={{ backgroundColor: "#950606" }} />

            </SafeAreaView>
        </ThemedView>
    )
}

const ToggleOption: React.FC<ToggleOptionProps> = ({ setting }) => {
    const enabledColor = useThemeColor({}, 'primary')
    const disabledColor = useThemeColor({}, 'surface')
    const color = useThemeColor({}, 'text')

    const [enabled, setEnabled] = useState<boolean | null>(null)

    // Load initial value from SecureStore
    React.useEffect(() => {
        setting.get().then(value => setEnabled(value))
    }, [])

    const toggle = async (value: boolean) => {
        setEnabled(value)
        await setting.set(value)
    }

    const openDetails = () => {
        router.push({
            pathname: "/(protected)/setting-info",
            params: { title: setting.title, details: setting.details },
        })
    }

    if (enabled === null) {
        return null // or a loading spinner
    }

    return (
        <View style={styles.row}>
            {/* Info button */}
            <TouchableOpacity onPress={openDetails}>
                <Info size={20} color={color} />
            </TouchableOpacity>

            {/* Label */}
            <ThemedText type="subtitle">{setting.title}</ThemedText>

            {/* Toggle buttons */}
            <View style={styles.toggleRow}>
                <TouchableOpacity
                    style={[
                        styles.toggleBtn,
                        !enabled ? { backgroundColor: enabledColor } : { backgroundColor: disabledColor },
                    ]}
                    onPress={() => toggle(false)}
                >
                    <ThemedText type="default">Off</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[
                        styles.toggleBtn,
                        enabled ? { backgroundColor: enabledColor } : { backgroundColor: disabledColor },
                    ]}
                    onPress={() => toggle(true)}
                >
                    <ThemedText style={[styles.toggleText, enabled && { color }]}>On</ThemedText>
                </TouchableOpacity>
            </View>
        </View>
    )
}


export default Settings

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    rightRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    toggleRow: {
        flexDirection: 'row',
        borderRadius: 12,
        overflow: 'hidden',
    },
    toggleBtn: {
        paddingHorizontal: 30,
        paddingVertical: 10,
        backgroundColor: '#ddd',
        alignItems: 'center',
        justifyContent: 'center',
    },
    toggleText: {
        fontSize: 14,
        fontWeight: '600',
    },
})
