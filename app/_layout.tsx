import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        <Stack.Screen name="support/live-chat" options={{ title: 'Live Chat' }} />
        <Stack.Screen name="support/phone-support" options={{ title: 'Phone Support' }} />
        <Stack.Screen name="support/email-tracking" options={{ title: 'Email Tracking' }} />
        <Stack.Screen name="support/knowledge-base" options={{ title: 'Knowledge Base' }} />
        <Stack.Screen name="payment/pci-compliance" options={{ title: 'PCI Compliance' }} />
        <Stack.Screen name="payment/instant-processing" options={{ title: 'Instant Processing' }} />
        <Stack.Screen name="payment/digital-receipt" options={{ title: 'Digital Receipts' }} />
        <Stack.Screen name="payment/payment-safety" options={{ title: 'Payment Safety' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
