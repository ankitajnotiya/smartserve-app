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

// Import support pages
import EmailTrackingPage from '../../app/support/email-tracking';
import KnowledgeBasePage from '../../app/support/knowledge-base';
import LiveChatPage from '../../app/support/live-chat';
import PhoneSupportPage from '../../app/support/phone-support';

type SupportPage = 'main' | 'emailTracking' | 'knowledgeBase' | 'liveChat' | 'phoneSupport';

const CustomerSupportPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [currentSupportPage, setCurrentSupportPage] = useState<SupportPage>('main');

  const handleSupportPagePress = (page: SupportPage) => {
    setCurrentSupportPage(page);
  };

  const handleBackToSupportMain = () => {
    setCurrentSupportPage('main');
  };

  // Render individual support pages
  if (currentSupportPage === 'emailTracking') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackToSupportMain}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Email Tracking</Text>
        </View>
        <ScrollView style={styles.content}>
          <EmailTrackingPage />
        </ScrollView>
      </SafeAreaView>
    );
  }
  if (currentSupportPage === 'knowledgeBase') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackToSupportMain}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Knowledge Base</Text>
        </View>
        <ScrollView style={styles.content}>
          <KnowledgeBasePage />
        </ScrollView>
      </SafeAreaView>
    );
  }
  if (currentSupportPage === 'liveChat') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackToSupportMain}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Live Chat</Text>
        </View>
        <ScrollView style={styles.content}>
          <LiveChatPage />
        </ScrollView>
      </SafeAreaView>
    );
  }
  if (currentSupportPage === 'phoneSupport') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackToSupportMain}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Phone Support</Text>
        </View>
        <ScrollView style={styles.content}>
          <PhoneSupportPage />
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
          <Text style={styles.headerTitle}>Customer Support</Text>
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <Text style={styles.heroIcon}>🎧</Text>
          <Text style={styles.heroTitle}>24/7 Help Center</Text>
          <Text style={styles.heroDescription}>
            Round-the-clock customer service and comprehensive help desk support
          </Text>
        </View>

        {/* Features */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Support Features</Text>
          
          <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => handleSupportPagePress('liveChat')}
          >
            <Text style={styles.featureIcon}>💬</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Live Chat Support</Text>
              <Text style={styles.featureDescription}>
                Instant chat with support representatives
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => handleSupportPagePress('phoneSupport')}
          >
            <Text style={styles.featureIcon}>📞</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Phone Support</Text>
              <Text style={styles.featureDescription}>
                Toll-free hotline for immediate assistance
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => handleSupportPagePress('emailTracking')}
          >
            <Text style={styles.featureIcon}>📧</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Email Tracking</Text>
              <Text style={styles.featureDescription}>
                Track and manage support requests via email
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => handleSupportPagePress('knowledgeBase')}
          >
            <Text style={styles.featureIcon}>📚</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Knowledge Base</Text>
              <Text style={styles.featureDescription}>
                Comprehensive self-help documentation and FAQs
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Support Stats */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Support Performance</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>24/7</Text>
              <Text style={styles.statLabel}>Availability</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>&lt; 2min</Text>
              <Text style={styles.statLabel}>Response Time</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>98%</Text>
              <Text style={styles.statLabel}>Satisfaction Rate</Text>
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
    backgroundColor: '#16a085',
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
    color: '#16a085',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
  },
});

export default CustomerSupportPage;
