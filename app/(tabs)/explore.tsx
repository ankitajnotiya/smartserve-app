import { Image } from 'expo-image';
import { Platform, StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { useRouter, Link } from 'expo-router';

import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Support & Payment
        </ThemedText>
      </ThemedView>
      
      <ScrollView showsVerticalScrollIndicator={false}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>Support Services</ThemedText>
        
        <Link href="/support/live-chat" style={styles.linkContainer}>
          <View style={styles.pageCard}>
            <View style={styles.pageHeader}>
              <IconSymbol name="message.circle" size={24} color="#007AFF" />
              <ThemedText type="defaultSemiBold" style={styles.pageTitle}>Live Chat</ThemedText>
              <IconSymbol name="chevron.right" size={16} color="#8E8E93" />
            </View>
            <ThemedText style={styles.pageDescription}>Chat with our support team in real-time</ThemedText>
          </View>
        </Link>

        <Link href="/support/phone-support" style={styles.linkContainer}>
          <View style={styles.pageCard}>
            <View style={styles.pageHeader}>
              <IconSymbol name="phone" size={24} color="#007AFF" />
              <ThemedText type="defaultSemiBold" style={styles.pageTitle}>Phone Support</ThemedText>
              <IconSymbol name="chevron.right" size={16} color="#8E8E93" />
            </View>
            <ThemedText style={styles.pageDescription}>Get help via phone call</ThemedText>
          </View>
        </Link>

        <Link href="/support/email-tracking" style={styles.linkContainer}>
          <View style={styles.pageCard}>
            <View style={styles.pageHeader}>
              <IconSymbol name="envelope" size={24} color="#007AFF" />
              <ThemedText type="defaultSemiBold" style={styles.pageTitle}>Email Tracking</ThemedText>
              <IconSymbol name="chevron.right" size={16} color="#8E8E93" />
            </View>
            <ThemedText style={styles.pageDescription}>Track your email support tickets</ThemedText>
          </View>
        </Link>

        <Link href="/support/knowledge-base" style={styles.linkContainer}>
          <View style={styles.pageCard}>
            <View style={styles.pageHeader}>
              <IconSymbol name="book" size={24} color="#007AFF" />
              <ThemedText type="defaultSemiBold" style={styles.pageTitle}>Knowledge Base</ThemedText>
              <IconSymbol name="chevron.right" size={16} color="#8E8E93" />
            </View>
            <ThemedText style={styles.pageDescription}>Browse help articles and guides</ThemedText>
          </View>
        </Link>

        <ThemedText type="subtitle" style={[styles.sectionTitle, styles.sectionSpacing]}>Payment Features</ThemedText>

        <Link href="/payment/pci-compliance" style={styles.linkContainer}>
          <View style={styles.pageCard}>
            <View style={styles.pageHeader}>
              <IconSymbol name="lock" size={24} color="#007AFF" />
              <ThemedText type="defaultSemiBold" style={styles.pageTitle}>PCI Compliance</ThemedText>
              <IconSymbol name="chevron.right" size={16} color="#8E8E93" />
            </View>
            <ThemedText style={styles.pageDescription}>Payment security standards</ThemedText>
          </View>
        </Link>

        <Link href="/payment/instant-processing" style={styles.linkContainer}>
          <View style={styles.pageCard}>
            <View style={styles.pageHeader}>
              <IconSymbol name="bolt" size={24} color="#007AFF" />
              <ThemedText type="defaultSemiBold" style={styles.pageTitle}>Instant Processing</ThemedText>
              <IconSymbol name="chevron.right" size={16} color="#8E8E93" />
            </View>
            <ThemedText style={styles.pageDescription}>Lightning-fast payment processing</ThemedText>
          </View>
        </Link>

        <Link href="/payment/digital-receipt" style={styles.linkContainer}>
          <View style={styles.pageCard}>
            <View style={styles.pageHeader}>
              <IconSymbol name="doc.text" size={24} color="#007AFF" />
              <ThemedText type="defaultSemiBold" style={styles.pageTitle}>Digital Receipts</ThemedText>
              <IconSymbol name="chevron.right" size={16} color="#8E8E93" />
            </View>
            <ThemedText style={styles.pageDescription}>Manage your payment receipts</ThemedText>
          </View>
        </Link>

        <Link href="/payment/payment-safety" style={styles.linkContainer}>
          <View style={styles.pageCard}>
            <View style={styles.pageHeader}>
              <IconSymbol name="shield" size={24} color="#007AFF" />
              <ThemedText type="defaultSemiBold" style={styles.pageTitle}>Payment Safety</ThemedText>
              <IconSymbol name="chevron.right" size={16} color="#8E8E93" />
            </View>
            <ThemedText style={styles.pageDescription}>Security and protection features</ThemedText>
          </View>
        </Link>

        <Collapsible title="App Information">
          <ThemedText>
            This app includes comprehensive support and payment features:{' '}
            <ThemedText type="defaultSemiBold">Support Pages</ThemedText> and{' '}
            <ThemedText type="defaultSemiBold">Payment Features</ThemedText>
          </ThemedText>
          <ThemedText>
            The layout file in <ThemedText type="defaultSemiBold">app/(tabs)/_layout.tsx</ThemedText>{' '}
            sets up the tab navigator.
          </ThemedText>
          <ExternalLink href="https://docs.expo.dev/router/introduction">
            <ThemedText type="link">Learn more</ThemedText>
          </ExternalLink>
        </Collapsible>
      </ScrollView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  sectionSpacing: {
    marginTop: 24,
  },
  pageCard: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  pageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  pageTitle: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  pageDescription: {
    fontSize: 14,
    opacity: 0.8,
    marginLeft: 36,
  },
  linkContainer: {
    textDecorationLine: 'none',
  },
});
