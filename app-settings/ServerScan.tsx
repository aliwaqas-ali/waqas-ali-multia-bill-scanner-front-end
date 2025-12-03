import * as SecureStore from "expo-secure-store";

type SettingConfig<T> = {
    key: string;
    title: string;
    details: string;
    initialValue: T;
    get: () => Promise<T>;
    set: (value: T) => Promise<void>;
};

// --- Server Scan Setting ---
const SERVER_SCAN_SETTING_KEY = "multi-bill-scanner-server-scan-setting-key";

export const ServerScanSetting: SettingConfig<boolean> = {
    key: SERVER_SCAN_SETTING_KEY,
    title: "Server Scan",
    details:
        "When enabled, you capture a photo of the barcode and the app sends it to the server for decoding. This reduces strain on lower-end devices, since the server handles the heavy processing.",
    initialValue: false,

    // Load setting from SecureStore (or fallback to initialValue)
    async get() {
        try {
            const stored = await SecureStore.getItemAsync(SERVER_SCAN_SETTING_KEY);
            return stored === "true";
        } catch {
            return this.initialValue;
        }
    },

    // Save setting to SecureStore
    async set(value: boolean) {
        await SecureStore.setItemAsync(SERVER_SCAN_SETTING_KEY, value.toString());
    },
};
