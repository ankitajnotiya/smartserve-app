import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';

// Import payment pages
import PaymentSafetyPage from '../../app/payment/payment-safety';
import PciCompliancePage from '../../app/payment/pci-compliance';
import DigitalReceiptPage from '../../app/payment/digital-receipt';
import InstantProcessingPage from '../../app/payment/instant-processing';

type PaymentPage = 'main' | 'paymentSafety' | 'pciCompliance' | 'digitalReceipt' | 'instantProcessing';

const PaymentProcessingPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [currentPaymentPage, setCurrentPaymentPage] = useState<PaymentPage>('main');

  const handlePaymentPagePress = (page: PaymentPage) => {
    setCurrentPaymentPage(page);
  };

  const handleBackToPaymentMain = () => {
    setCurrentPaymentPage('main');
  };

  // Render individual payment pages
  if (currentPaymentPage === 'paymentSafety') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackToPaymentMain}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Payment Safety</Text>
        </View>
        <ScrollView style={styles.content}>
          <PaymentSafetyPage />
        </ScrollView>
      </SafeAreaView>
    );
  }
  if (currentPaymentPage === 'pciCompliance') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackToPaymentMain}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>PCI Compliance</Text>
        </View>
        <ScrollView style={styles.content}>
          <PciCompliancePage />
        </ScrollView>
      </SafeAreaView>
    );
  }
  if (currentPaymentPage === 'digitalReceipt') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackToPaymentMain}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Digital Receipt</Text>
        </View>
        <ScrollView style={styles.content}>
          <DigitalReceiptPage />
        </ScrollView>
      </SafeAreaView>
    );
  }
  if (currentPaymentPage === 'instantProcessing') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackToPaymentMain}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Instant Processing</Text>
        </View>
        <ScrollView style={styles.content}>
          <InstantProcessingPage />
        </ScrollView>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Payment Processing</Text>
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <Text style={styles.heroIcon}>💳</Text>
          <Text style={styles.heroTitle}>Secure Payment Gateway</Text>
          <Text style={styles.heroDescription}>
            Fast, secure, and reliable payment processing for your restaurant
          </Text>
        </View>

        {/* Features */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Payment Features</Text>
          
          <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => handlePaymentPagePress('paymentSafety')}
          >
            <Text style={styles.featureIcon}>🔒</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Payment Safety</Text>
              <Text style={styles.featureDescription}>
                Comprehensive security measures for payment protection
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => handlePaymentPagePress('pciCompliance')}
          >
            <Text style={styles.featureIcon}>🔒</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>PCI Compliant</Text>
              <Text style={styles.featureDescription}>
                Bank-level security for all payment transactions
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => handlePaymentPagePress('instantProcessing')}
          >
            <Text style={styles.featureIcon}>⚡</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Instant Processing</Text>
              <Text style={styles.featureDescription}>
                Process payments in under 2 seconds
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => handlePaymentPagePress('digitalReceipt')}
          >
            <Text style={styles.featureIcon}>🧾</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Digital Receipts</Text>
              <Text style={styles.featureDescription}>
                Email and SMS receipts for customer convenience
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Payment Stats */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Payment Analytics</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>99.9%</Text>
              <Text style={styles.statLabel}>Uptime</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>1.2s</Text>
              <Text style={styles.statLabel}>Avg. Time</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>0%</Text>
              <Text style={styles.statLabel}>Fraud Rate</Text>
            </View>
          </View>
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
  content: {
    flex: 1,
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
    backgroundColor: '#e74c3c',
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  heroIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 10,
  },
  heroDescription: {
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
    opacity: 0.9,
  },
  featuresSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 3,
  },
  featureIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  featureDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
  statsSection: {
    padding: 20,
    backgroundColor: '#ffffff',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    marginHorizontal: 5,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#e74c3c',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
  },
});

export default PaymentProcessingPage;
