import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Platform,
} from 'react-native';

const PrivacyPolicyPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Privacy Policy</Text>
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>
            <Text style={styles.titlePart1}>Privacy</Text>
            <Text style={styles.titlePart2}> Policy</Text>
          </Text>
          <Text style={styles.heroSubtitle}>
            Your privacy is our priority
          </Text>
          <Text style={styles.heroDescription}>
            Last updated: January 1, 2025
          </Text>
        </View>

        {/* Content Sections */}
        <View style={styles.content}>
          <View style={styles.contentCard}>
            <Text style={styles.sectionTitle}>Information We Collect</Text>
            <Text style={styles.sectionText}>
              We collect information you provide directly to us, such as when you create an account, use our services, or contact us for support.
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Personal Information: Name, email, phone number</Text>
              <Text style={styles.bullet}>• Restaurant Details: Business name, address, type</Text>
              <Text style={styles.bullet}>• Usage Data: How you interact with our services</Text>
              <Text style={styles.bullet}>• Device Information: IP address, browser type</Text>
            </View>
          </View>

          <View style={styles.contentCard}>
            <Text style={styles.sectionTitle}>How We Use Your Information</Text>
            <Text style={styles.sectionText}>
              We use the information we collect to provide, maintain, and improve our services.
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Service Delivery: Process orders and manage reservations</Text>
              <Text style={styles.bullet}>• Communication: Send updates and support messages</Text>
              <Text style={styles.bullet}>• Analytics: Understand usage patterns to improve services</Text>
              <Text style={styles.bullet}>• Security: Protect against fraud and abuse</Text>
            </View>
          </View>

          <View style={styles.contentCard}>
            <Text style={styles.sectionTitle}>Information Sharing</Text>
            <Text style={styles.sectionText}>
              We do not sell, trade, or otherwise transfer your personal information to third parties without your consent.
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Service Providers: Only when necessary for service delivery</Text>
              <Text style={styles.bullet}>• Legal Requirements: When required by law</Text>
              <Text style={styles.bullet}>• Business Transfers: If we merge or are acquired</Text>
              <Text style={styles.bullet}>• Your Consent: When you explicitly agree</Text>
            </View>
          </View>

          <View style={styles.contentCard}>
            <Text style={styles.sectionTitle}>Data Security</Text>
            <Text style={styles.sectionText}>
              We implement appropriate security measures to protect your personal information.
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Encryption: SSL/TLS for data transmission</Text>
              <Text style={styles.bullet}>• Access Controls: Limited access to sensitive data</Text>
              <Text style={styles.bullet}>• Regular Audits: Security assessments and updates</Text>
              <Text style={styles.bullet}>• Backup Systems: Regular data backups and recovery</Text>
            </View>
          </View>

          <View style={styles.contentCard}>
            <Text style={styles.sectionTitle}>Your Rights</Text>
            <Text style={styles.sectionText}>
              You have the right to access, update, or delete your personal information.
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Access: View your personal information anytime</Text>
              <Text style={styles.bullet}>• Correction: Update inaccurate or incomplete data</Text>
              <Text style={styles.bullet}>• Deletion: Remove your account and data</Text>
              <Text style={styles.bullet}>• Portability: Export your data in usable format</Text>
            </View>
          </View>

          {/* <View style={styles.contactCard}>
            <Text style={styles.sectionTitle}>Contact Us</Text>
            <Text style={styles.sectionText}>
              If you have any questions about this Privacy Policy, please contact us:
            </Text>
            <View style={styles.contactInfo}>
              <View style={styles.contactItem}>
                <Text style={styles.contactIcon}>📧</Text>
                <Text style={styles.contactText}>support@CareerBridge.com</Text>
              </View>
              <View style={styles.contactItem}>
                <Text style={styles.contactIcon}>📞</Text>
                <Text style={styles.contactText}>+1-800-555-1234</Text>
              </View>
            </View>
          </View> */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 15,
  },
  backButtonText: {
    fontSize: 16,
    color: '#947550',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginLeft: 20,
  },
  hero: {
    backgroundColor: '#947550',
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: Platform.OS === 'web' ? 36 : 22,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 12,
  },
  titlePart1: {
    color: '#ffffff',
  },
  titlePart2: {
    color: '#2c3e50',
  },
  heroSubtitle: {
    fontSize: Platform.OS === 'web' ? 18 : 14,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
    opacity: 0.9,
  },
  heroDescription: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.7,
  },
  content: {
    padding: 40,
    marginTop: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: Platform.OS === 'web' ? 24 : 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 16,
    color: '#7f8c8d',
    lineHeight: 24,
  },
  contactInfo: {
    fontSize: 16,
    color: '#947550',
    fontWeight: '600',
    marginTop: 8,
  },
  contentCard: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 16,
    marginBottom: 20,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 3,
  },
  bulletPoints: {
    marginTop: 16,
  },
  bullet: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 8,
    lineHeight: 22,
  },
  contactCard: {
    backgroundColor: '#947550',
    padding: 24,
    borderRadius: 16,
    marginBottom: 20,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  contactIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  contactText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '500',
  },
});

export default PrivacyPolicyPage;
