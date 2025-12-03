import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';

export default function ServerErrorScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Service Unavailable' }} />
      <ThemedView style={styles.container}>
        <ThemedText type="title">😕 Oops, we hit a snag</ThemedText>
        <ThemedText type="default" style={styles.message}>
          Our servers are having a little trouble right now.
          Don’t worry—it’s not you, it’s us.
          Please try again in a few minutes.
        </ThemedText>
        <ThemedText type="muted" style={styles.tip}>
          Tip: Check your internet connection just in case.
        </ThemedText>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  message: {
    marginTop: 15,
    textAlign: 'center',
    lineHeight: 20,
  },
  tip: {
    marginTop: 25,
    textAlign: 'center',
    fontSize: 13,
    opacity: 0.7,
  },
});
