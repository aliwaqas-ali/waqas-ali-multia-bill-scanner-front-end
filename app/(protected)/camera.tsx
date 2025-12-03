import { ThemedView } from "@/components/ThemedView";
import { useScannedBills } from "@/hooks/useBills";
import { useThemeColor } from "@/hooks/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";

export default function ScannerScreen() {
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);
    const [torch, setTorch] = useState(false);
    const cameraRef = useRef(null);

    let { saveNewBill } = useScannedBills()

    let color = useThemeColor({}, "text")
    const primary = useThemeColor({}, "primary");

    // Scan line animation
    const translateY = useSharedValue(0);
    useEffect(() => {
        translateY.value = withRepeat(
            withTiming(180, { duration: 1500, easing: Easing.inOut(Easing.quad) }),
            -1,
            true
        );
    }, []);

    const animatedLineStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }],
    }));

    if (!permission) return <View />;

    if (!permission.granted) {
        return (
            <SafeAreaView style={styles.centered}>
                <Text style={styles.message}>We need your permission to use the camera</Text>
                <TouchableOpacity style={[styles.permissionButton, { backgroundColor: primary }]} onPress={requestPermission}>
                    <Text style={styles.permissionText}>Grant Permission</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    const handleBarcodeScanned = async ({ data }: { data: string }) => {
        if (scanned) return;
        setScanned(true);
        saveNewBill(data);
        setScanned(false)
    };

    return (
        <ThemedView style={styles.screen}>
            {/* Square Camera Box */}
            <ThemedView style={styles.cameraWrapper}>
                <CameraView
                    ref={cameraRef}
                    style={styles.camera}
                    facing="back"
                    enableTorch={torch}
                    ratio="1:1"
                    onBarcodeScanned={handleBarcodeScanned}
                    barcodeScannerSettings={{
                        barcodeTypes: ["ean13", "ean8", "code128", "code39", "upc_a", "upc_e"],
                    }}
                >
                    {/* Animated Scan Line */}
                    <Animated.View style={[styles.scanLine, animatedLineStyle]} />

                    {/* Scan hint overlay */}
                    <View style={styles.hintBox}>
                        <Text style={styles.hint}>Align the barcode inside the box</Text>
                    </View>
                </CameraView>
            </ThemedView>

            {/* Bottom Bar with Controls */}
            <ThemedView style={styles.bottomBar}>
                <TouchableOpacity onPress={() => setTorch(!torch)} style={styles.actionButton}>
                    <Ionicons
                        name={torch ? "flashlight" : "flashlight-outline"}
                        size={28}
                        color={color}
                    />
                    <Text style={styles.buttonLabel}>Flash</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setScanned(false)} style={[styles.actionButton]}>
                    <Ionicons name="refresh" size={28} color={color} />
                    <Text style={styles.buttonLabel}>Reset</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.back()} style={styles.actionButton}>
                    <Ionicons name="close" size={28} color={color} />
                    <Text style={styles.buttonLabel}>Close</Text>
                </TouchableOpacity>
            </ThemedView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        justifyContent: "center",
    },

    cameraWrapper: {
        alignItems: "center",
        justifyContent: "center",
        marginTop: 40,
    },

    camera: {
        width: "100%",
        aspectRatio: 1, // ✅ keeps square shape
        borderRadius: 3,
        overflow: "hidden",
    },

    scanLine: {
        position: "absolute",
        width: "100%",
        height: 2,
        backgroundColor: "red",
        opacity: 0.8,
    },

    hintBox: {
        position: "absolute",
        bottom: 12,
        width: "100%",
        alignItems: "center",
    },
    hint: {
        backgroundColor: "rgba(0,0,0,0.6)",
        color: "white",
        fontSize: 14,
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 16,
    },

    bottomBar: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
        paddingVertical: 12,
    },

    actionButton: {
        alignItems: "center",
    },
    buttonLabel: {
        color: "white",
        fontSize: 12,
        marginTop: 4,
    },

    centered: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    message: { textAlign: "center", paddingBottom: 10 },
    permissionButton: {
        padding: 12,
        borderRadius: 8,
        marginTop: 12,
    },
    permissionText: { color: "white", fontWeight: "bold" },
});
