import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';

export default function ServerErrorScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Service Unavailable' }} />
      <ThemedView style={styles.container}>
        <ThemedText type="title">Oops! Something went wrong.</ThemedText>
        <ThemedText type="default" style={styles.message}>
          The service is currently unavailable. Please try again after some time.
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
  },
});
