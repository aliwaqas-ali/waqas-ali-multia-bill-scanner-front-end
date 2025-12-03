import { useThemeColor } from '@/hooks/useThemeColor'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import React from 'react'
import { StyleSheet } from 'react-native'
import { ThemedButton } from './ThemedButton'
import { ThemedText } from './ThemedText'
import { ThemedView } from './ThemedView'

export const TopBar = () => {
    let Background = useThemeColor({}, "surface")
    let color = useThemeColor({}, "text")
    return (
        <ThemedView style={{ ...styles.Conatiner, backgroundColor: Background }} >
            <ThemedText style={styles.Title}>
                Home
            </ThemedText>
            <ThemedButton style={{ ...styles.button, backgroundColor: Background }} title={
                <Ionicons name='settings' color={color} size={28} style={{ backgroundColor: Background }} />
            } onPress={
                () => { router.push("/(protected)/settings") }
            } />
        </ThemedView>
    )
}


const styles = StyleSheet.create({
    Conatiner: {
        width: "100%",
        paddingHorizontal: 12,
        flexDirection: 'row',
        justifyContent: "space-between",
        alignItems: "center",
    },
    Title: {
        fontSize: 20,
        fontWeight: "bold",
    },
    button: {
        width: "auto",
        height: "auto",
        padding: 10,
    }
})