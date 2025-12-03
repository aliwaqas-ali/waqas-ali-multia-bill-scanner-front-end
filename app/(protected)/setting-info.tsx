import { ThemedText } from '@/components/ThemedText'
import { ThemedView } from '@/components/ThemedView'
import { useThemeColor } from '@/hooks/useThemeColor'
import { router, Stack, useLocalSearchParams } from 'expo-router'
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function SettingInfoScreen() {
  const { title, details } = useLocalSearchParams<{ title: string; details: string }>()
  const primary = useThemeColor({}, 'primary')

  return (
    <ThemedView style={{ flex: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />

      <SafeAreaView style={styles.container}>
        {/* Back Button */}
        <TouchableOpacity style={[styles.backBtn, { backgroundColor: primary }]} onPress={() => router.back()}>
          <ThemedText style={styles.backText}>← Go Back</ThemedText>
        </TouchableOpacity>

        {/* Content */}
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="title" style={styles.title}>
            {title}
          </ThemedText>
          <ThemedText type="default" style={styles.details}>
            {details}
          </ThemedText>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  title: {
    marginBottom: 20,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
  },
  details: {
    textAlign: 'justify',
    lineHeight: 24,
    fontSize: 16,
  },
  backBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 10,
  },
  backText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
})
