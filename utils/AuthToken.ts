import { authTokenKey } from "@/constants/StorageKeys";
import * as secureStore from "expo-secure-store";


export const setAuthToken = async (token: string | null) => {
    if (typeof token == "string") {
        await secureStore.setItemAsync(authTokenKey, token)
        return
    }
    await secureStore.deleteItemAsync(authTokenKey);
}

export const getAuthToken = async (): Promise<string | null> => {
    return await secureStore.getItemAsync(authTokenKey);
};