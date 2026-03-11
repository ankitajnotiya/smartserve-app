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

const AboutPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>About Us</Text>
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>
              <Text style={styles.titlePart1}>About</Text>
              <Text style={styles.titlePart2}> CareerBridge</Text>
            </Text>
            <Text style={styles.heroSubtitle}>
              Complete Restaurant Management Solution for Modern Businesses
            </Text>
            <Text style={styles.heroDescription}>
              Streamline operations, boost efficiency, and grow your restaurant with our comprehensive management solutions
            </Text>
          </View>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>Since 2020</Text>
          </View>
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>500+</Text>
              <Text style={styles.statLabel}>Restaurants</Text>
              <Text style={styles.statDescription}>Managed successfully</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>50K+</Text>
              <Text style={styles.statLabel}>Happy Users</Text>
              <Text style={styles.statDescription}>Across the globe</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>99.9%</Text>
              <Text style={styles.statLabel}>Uptime</Text>
              <Text style={styles.statDescription}>Service reliability</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>24/7</Text>
              <Text style={styles.statLabel}>Support</Text>
              <Text style={styles.statDescription}>Always here for you</Text>
            </View>
          </View>
        </View>

        {/* Why Choose Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Choose CareerBridge?</Text>
          <Text style={styles.sectionSubtitle}>
            Discover the features that make us the preferred choice for restaurant management
          </Text>
          
          <View style={styles.featuresGrid}>
            <View style={styles.featureCard}>
              <View style={styles.featureIconContainer}>
                <Text style={styles.featureIcon}>🍽️</Text>
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Wide Range of Services</Text>
                <Text style={styles.featureDescription}>
                  Comprehensive solutions for all your restaurant management needs, from order processing to inventory control
                </Text>
              </View>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIconContainer}>
                <Text style={styles.featureIcon}>👥</Text>
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Verified Professionals</Text>
                <Text style={styles.featureDescription}>
                  Our service providers are carefully vetted for skill and professionalism in restaurant technology
                </Text>
              </View>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIconContainer}>
                <Text style={styles.featureIcon}>💳</Text>
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Easy Payment Processing</Text>
                <Text style={styles.featureDescription}>
                  A user-friendly platform that simplifies payment processing with secure and instant transactions
                </Text>
              </View>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIconContainer}>
                <Text style={styles.featureIcon}>📈</Text>
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Analytics & Insights</Text>
                <Text style={styles.featureDescription}>
                  Advanced analytics and reporting tools to help you make data-driven business decisions
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Services Overview */}
        <View style={styles.servicesSection}>
          <Text style={styles.sectionTitle}>Our Services</Text>
          <Text style={styles.sectionSubtitle}>
            Complete restaurant management solutions tailored for your business
          </Text>
          
          <View style={styles.servicesGrid}>
            <View style={styles.serviceItem}>
              <View style={styles.serviceIconContainer}>
                <Text style={styles.serviceIcon}>📋</Text>
              </View>
              <Text style={styles.serviceName}>Order Management</Text>
              <Text style={styles.serviceDesc}>Efficient processing</Text>
            </View>
            <View style={styles.serviceItem}>
              <View style={styles.serviceIconContainer}>
                <Text style={styles.serviceIcon}>📊</Text>
              </View>
              <Text style={styles.serviceName}>Inventory Control</Text>
              <Text style={styles.serviceDesc}>Real-time tracking</Text>
            </View>
            <View style={styles.serviceItem}>
              <View style={styles.serviceIconContainer}>
                <Text style={styles.serviceIcon}>👥</Text>
              </View>
              <Text style={styles.serviceName}>Staff Management</Text>
              <Text style={styles.serviceDesc}>Team scheduling</Text>
            </View>
            <View style={styles.serviceItem}>
              <View style={styles.serviceIconContainer}>
                <Text style={styles.serviceIcon}>💳</Text>
              </View>
              <Text style={styles.serviceName}>Payment Processing</Text>
              <Text style={styles.serviceDesc}>Secure payments</Text>
            </View>
            <View style={styles.serviceItem}>
              <View style={styles.serviceIconContainer}>
                <Text style={styles.serviceIcon}>📈</Text>
              </View>
              <Text style={styles.serviceName}>Analytics & Reports</Text>
              <Text style={styles.serviceDesc}>Business insights</Text>
            </View>
            <View style={styles.serviceItem}>
              <View style={styles.serviceIconContainer}>
                <Text style={styles.serviceIcon}>🍽️</Text>
              </View>
              <Text style={styles.serviceName}>Menu Management</Text>
              <Text style={styles.serviceDesc}>Dynamic updates</Text>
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
    flex: 1,
    textAlign: 'center',
  },
  hero: {
    backgroundColor: '#947550',
    paddingVertical: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
    position: 'relative',
  },
  heroContent: {
    alignItems: 'center',
    maxWidth: 800,
  },
  heroTitle: {
    fontSize: Platform.OS === 'web' ? 36 : 22,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 16,
  },
  titlePart1: {
    color: '#ffffff',
  },
  titlePart2: {
    color: '#f8f9fa',
  },
  heroSubtitle: {
    fontSize: Platform.OS === 'web' ? 18 : 14,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.9,
  },
  heroDescription: {
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
    opacity: 0.8,
    lineHeight: 24,
    maxWidth: 600,
  },
  heroBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  heroBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  statsSection: {
    padding: 40,
    backgroundColor: '#ffffff',
    marginTop: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    gap: 12,
  },
  statCard: {
    width: '47%',
    alignItems: 'center',
    padding: 18,
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    minHeight: 120,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#947550',
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  statDescription: {
    fontSize: 11,
    color: '#7f8c8d',
    textAlign: 'center',
    lineHeight: 14,
  },
  section: {
    padding: 40,
    backgroundColor: '#f8f9fa',
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: Platform.OS === 'web' ? 32 : 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
    textAlign: 'center',
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
    maxWidth: 600,
    alignSelf: 'center',
  },
  featuresGrid: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  featureCard: {
    width: '90%',
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 22,
    borderRadius: 16,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 3,
    minHeight: 100,
  },
  featureIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  featureIcon: {
    fontSize: 24,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 6,
  },
  featureDescription: {
    fontSize: 12,
    color: '#7f8c8d',
    lineHeight: 16,
  },
  servicesSection: {
    padding: 40,
    backgroundColor: '#ffffff',
    marginTop: 20,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 24,
  },
  serviceIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#947550',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceIcon: {
    fontSize: 32,
    color: '#ffffff',
  },
  serviceName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 4,
  },
  serviceDesc: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  contactSection: {
    padding: 40,
    backgroundColor: '#f8f9fa',
  },
  contactHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  contactTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  contactSubtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 500,
  },
  contactCards: {
    gap: 16,
    maxWidth: 600,
    alignSelf: 'center',
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 3,
  },
  contactIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#947550',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  contactIcon: {
    fontSize: 24,
    color: '#ffffff',
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7f8c8d',
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  contactArrow: {
    fontSize: 20,
    color: '#947550',
    fontWeight: 'bold',
  },
});

export default AboutPage;
