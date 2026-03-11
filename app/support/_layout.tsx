import { Stack } from 'expo-router';

export default function SupportLayout() {
  return (
    <Stack>
      <Stack.Screen name="live-chat" options={{ title: 'Live Chat' }} />
      <Stack.Screen name="phone-support" options={{ title: 'Phone Support' }} />
      <Stack.Screen name="email-tracking" options={{ title: 'Email Tracking' }} />
      <Stack.Screen name="knowledge-base" options={{ title: 'Knowledge Base' }} />
    </Stack>
  );
}
