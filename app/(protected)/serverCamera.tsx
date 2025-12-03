import { ThemedView } from "@/components/ThemedView";
import { useScannedBills } from "@/hooks/useBills";
import { useThemeColor } from "@/hooks/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRef, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function ServerScanScreen() {
    const [permission, requestPermission] = useCameraPermissions();
    const [loading, setLoading] = useState(false);
    const [torch, setTorch] = useState(false);
    const cameraRef = useRef<any>(null);
    const { getBarcode } = useScannedBills();

    let primaryColor = useThemeColor({}, "primary")
    let borderColor = useThemeColor({}, "border")
    let color = useThemeColor({}, "text")

    if (!permission) return <View />;
    if (!permission.granted) {
        return (
            <SafeAreaView style={styles.centered}>
                <Text style={styles.message}>We need your permission to use the camera</Text>
                <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
                    <Text style={styles.permissionText}>Grant Permission</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    const takePicture = async () => {
        if (!cameraRef.current) return;
        try {
            setLoading(true);
            const photo = await cameraRef.current.takePictureAsync({
                base64: true,
                quality: 0.8,
            });

            console.log("Photo captured, sending to server for decoding...");
            console.log("Photo base64 length:", photo.base64?.length);

            const data = await getBarcode(photo.base64);
        
            setLoading(false);

            if (true) {
                Alert.alert("Decoded Barcode");
            } else {
            }
        } catch (err) {
            setLoading(false);
            Alert.alert("Error", String(err));
        }
    };

    return (
        <ThemedView style={styles.screen}>
            {/* Centered camera box */}
            <View>
                <CameraView
                    ref={cameraRef}
                    style={styles.camera}
                    facing="back"
                    enableTorch={torch}
                    ratio="1:1" // ✅ strictly square scanner box
                />

                {/* Loading overlay inside camera box */}
                {loading && (
                    <View style={styles.loadingOverlay}>
                        <ActivityIndicator size="large" color="white" />
                        <Text style={styles.loadingText}>Processing...</Text>
                    </View>
                )}
            </View>

            {/* Bottom action bar */}
            <View style={styles.bottomBar}>
                {/* Flash button */}
                <TouchableOpacity
                    style={[styles.sideButton, torch && styles.sideButtonActive, { backgroundColor: primaryColor, borderColor: borderColor }]}
                    onPress={() => setTorch(!torch)}
                >
                    <Ionicons
                        name={torch ? "flashlight" : "flashlight-outline"}
                        size={28}
                        color="white"
                    />
                </TouchableOpacity>

                {/* Big round snap button */}
                <TouchableOpacity style={[styles.snapButton, { backgroundColor: primaryColor, borderColor }]} onPress={takePicture}>
                    <Ionicons name="camera" size={34} color={color} />
                </TouchableOpacity>

                <View style={{ ...styles.sideButton, backgroundColor: "none" }} />
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        justifyContent: "center",
    },

    camera: {
        width: "100%",
        aspectRatio: 1, 
        borderRadius: 3,
        overflow: "hidden",
    },

    bottomBar: {
        position: "relative",
        top: '8%',
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
    },

    sideButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.5)",
    },

    sideButtonActive: {
        backgroundColor: "rgba(255, 215, 0, 0.4)",
    },

    snapButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 4,
    },

    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "center",
        alignItems: "center",
    },
    loadingText: { color: "white", marginTop: 10 },

    centered: { flex: 1, justifyContent: "center", alignItems: "center" },
    message: { textAlign: "center", marginBottom: 10 },
    permissionButton: {
        padding: 12,
        backgroundColor: "#007AFF",
        borderRadius: 8,
        marginTop: 12,
    },
    permissionText: { color: "white", fontWeight: "bold" },
});
