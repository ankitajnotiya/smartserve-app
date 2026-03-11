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

const TermsConditionsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Terms & Conditions</Text>
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>
            <Text style={styles.titlePart1}>Terms</Text>
            <Text style={styles.titlePart2}> & Conditions</Text>
          </Text>
          <Text style={styles.heroSubtitle}>
            Terms of use for CareerBridge services
          </Text>
          <Text style={styles.heroDescription}>
            Last updated: January 1, 2025
          </Text>
        </View>

        {/* Content Sections */}
        <View style={styles.content}>
          <View style={styles.contentCard}>
            <Text style={styles.sectionTitle}>Acceptance of Terms</Text>
            <Text style={styles.sectionText}>
              By accessing and using CareerBridge, you accept and agree to be bound by terms and provision of this agreement.
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Creating an account constitutes acceptance</Text>
              <Text style={styles.bullet}>• Continued use confirms ongoing agreement</Text>
              <Text style={styles.bullet}>• Violation may result in account termination</Text>
            </View>
          </View>

          <View style={styles.contentCard}>
            <Text style={styles.sectionTitle}>Use License</Text>
            <Text style={styles.sectionText}>
              Permission is granted to temporarily download one copy of the materials on CareerBridge for personal, non-commercial transitory viewing only.
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Single user license per account</Text>
              <Text style={styles.bullet}>• Non-commercial use only</Text>
              <Text style={styles.bullet}>• No redistribution without permission</Text>
              <Text style={styles.bullet}>• License terminates upon account closure</Text>
            </View>
          </View>

          <View style={styles.contentCard}>
            <Text style={styles.sectionTitle}>Disclaimer</Text>
            <Text style={styles.sectionText}>
              The materials on CareerBridge are provided on an 'as is' basis. CareerBridge makes no warranties, expressed or implied.
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• No guarantee of accuracy or reliability</Text>
              <Text style={styles.bullet}>• Service availability not guaranteed</Text>
              <Text style={styles.bullet}>• Use at your own risk</Text>
              <Text style={styles.bullet}>• No liability for consequential damages</Text>
            </View>
          </View>

          <View style={styles.contentCard}>
            <Text style={styles.sectionTitle}>Limitations</Text>
            <Text style={styles.sectionText}>
              In no event shall CareerBridge or its suppliers be liable for any damages.
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Maximum liability: $100 USD</Text>
              <Text style={styles.bullet}>• No liability for lost profits</Text>
              <Text style={styles.bullet}>• No liability for data loss</Text>
              <Text style={styles.bullet}>• Claims must be filed within 30 days</Text>
            </View>
          </View>

          <View style={styles.contentCard}>
            <Text style={styles.sectionTitle}>Accuracy of Materials</Text>
            <Text style={styles.sectionText}>
              The materials appearing on CareerBridge could include technical, typographical, or photographic errors.
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• We do not warrant materials are current</Text>
              <Text style={styles.bullet}>• Errors corrected without notice</Text>
              <Text style={styles.bullet}>• Updates may be made periodically</Text>
              <Text style={styles.bullet}>• User verification recommended</Text>
            </View>
          </View>

          <View style={styles.contentCard}>
            <Text style={styles.sectionTitle}>Modifications</Text>
            <Text style={styles.sectionText}>
              CareerBridge may revise these terms of service for its website at any time without notice.
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Changes effective immediately upon posting</Text>
              <Text style={styles.bullet}>• Continued use constitutes acceptance</Text>
              <Text style={styles.bullet}>• Material changes may affect service</Text>
              <Text style={styles.bullet}>• Users responsible for reviewing updates</Text>
            </View>
          </View>

          <View style={styles.contentCard}>
            <Text style={styles.sectionTitle}>Governing Law</Text>
            <Text style={styles.sectionText}>
              These terms and conditions are governed by and construed in accordance with laws of your jurisdiction.
            </Text>
            <View style={styles.bulletPoints}>
              <Text style={styles.bullet}>• Jurisdiction: State of Delaware, USA</Text>
              <Text style={styles.bullet}>• Arbitration required for disputes</Text>
              <Text style={styles.bullet}>• Class actions waived</Text>
              <Text style={styles.bullet}>• English version prevails</Text>
            </View>
          </View>

          {/* <View style={styles.contactCard}>
            <Text style={styles.sectionTitle}>Contact Information</Text>
            <Text style={styles.sectionText}>
              Questions about the Terms & Conditions should be sent to us at:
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

export default TermsConditionsPage;
