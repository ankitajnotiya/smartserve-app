import { Stack } from 'expo-router';

export default function PaymentLayout() {
  return (
    <Stack>
      <Stack.Screen name="pci-compliance" options={{ title: 'PCI Compliance' }} />
      <Stack.Screen name="instant-processing" options={{ title: 'Instant Processing' }} />
      <Stack.Screen name="digital-receipt" options={{ title: 'Digital Receipts' }} />
      <Stack.Screen name="payment-safety" options={{ title: 'Payment Safety' }} />
    </Stack>
  );
}
