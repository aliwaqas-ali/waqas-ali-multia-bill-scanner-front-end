import { ServerScanSetting } from "@/app-settings/ServerScan";
import { BillCard } from "@/components/billCard";
import ThemedStatusBar from "@/components/StatusBar";
import { ThemedButton } from "@/components/ThemedButton";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { TopBar } from "@/components/TopBar";
import { useAuth } from "@/hooks/useAuth";
import { useScannedBills } from "@/hooks/useBills";
import { useThemeColor } from "@/hooks/useThemeColor";
import { router } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
    const { logout, isLoggedIn } = useAuth();
    const { scannedBills, sum, deleteBill } = useScannedBills();
    const accent = useThemeColor({}, "surface");
    const border = useThemeColor({}, "border");

    return (
        <>
            <ThemedStatusBar />
            <ThemedView style={styles.screen}>
                <SafeAreaView style={styles.safeArea}>
                    <TopBar />

                    {/* Bills card */}
                    <ThemedView style={[styles.card, { borderColor: border }]}>
                        <ThemedView style={[styles.header, { backgroundColor: accent }]}>
                            <ThemedText type="subtitle">Bills</ThemedText>
                            <ThemedText type="subtitle">Total: {sum()}</ThemedText>
                        </ThemedView>

                        <ScrollView contentContainerStyle={styles.list}>
                            {scannedBills.length === 0 ? (
                                <ThemedText type="defaultSemiBold">No bills yet</ThemedText>
                            ) : (
                                scannedBills.map((bill, i) => (
                                    <BillCard key={i} bill={bill} onDelete={() => {
                                        deleteBill(bill.scannedString);
                                    }} />
                                ))
                            )}
                        </ScrollView>
                    </ThemedView>

                    {/* Scan button */}
                    <ThemedView style={styles.buttonWrapper}>
                        <ThemedButton
                            title="Scan"
                            onPress={async () => {
                                if (await ServerScanSetting.get()) {
                                    router.push("/(protected)/serverCamera");
                                } else {
                                    router.push("/(protected)/camera");
                                }
                            }}
                        />
                    </ThemedView>
                </SafeAreaView>
            </ThemedView>
        </>
    );
};

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        alignItems: "center",
    },
    safeArea: {
        flex: 1,
        width: "100%",
        alignItems: "center",
    },
    card: {
        width: "90%",
        flex: 1,
        marginTop: 24,
        borderWidth: 2,
        borderRadius: 12,
        overflow: "hidden", // keeps scrollview inside cleanly
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 12,
    },
    list: {
        padding: 16,
        gap: 0,
    },
    buttonWrapper: {
        width: "90%",
        paddingVertical: 16,
    },
});

export default HomeScreen;
