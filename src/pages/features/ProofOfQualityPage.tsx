import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Image,
  FlatList,
} from 'react-native';

interface ProofOfQualityPageProps {
  onBack: () => void;
}

const ProofOfQualityPage: React.FC<ProofOfQualityPageProps> = ({ onBack }) => {
  const qualityFeatures = [
    {
      id: 1,
      title: 'Verified Restaurants',
      description: 'All restaurants are verified and quality checked',
      icon: '✅',
      color: '#27ae60',
    },
    {
      id: 2,
      title: 'Customer Reviews',
      description: 'Real customer feedback and ratings',
      icon: '⭐',
      color: '#f39c12',
    },
    {
      id: 3,
      title: 'Quality Assurance',
      description: 'Regular quality checks and monitoring',
      icon: '🔍',
      color: '#3498db',
    },
    {
      id: 4,
      title: 'Certified Partners',
      description: 'Only certified and trusted partners',
      icon: '🏆',
      color: '#9b59b6',
    },
    {
      id: 5,
      title: 'Food Safety',
      description: '100% food safety compliance',
      icon: '🛡️',
      color: '#e74c3c',
    },
    {
      id: 6,
      title: 'Best Price Guarantee',
      description: 'Competitive prices with quality assurance',
      icon: '💰',
      color: '#16a085',
    },
  ];

  const qualityStats = [
    { label: 'Verified Restaurants', value: '500+' },
    { label: 'Happy Customers', value: '50K+' },
    { label: 'Quality Score', value: '4.8/5' },
    { label: 'Certification Rate', value: '100%' },
  ];

  const renderQualityFeature = ({ item }: any) => (
    <View style={[styles.featureCard, { borderLeftColor: item.color }]}>
      <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
        <Text style={styles.featureIcon}>{item.icon}</Text>
      </View>
      <View style={styles.featureContent}>
        <Text style={styles.featureTitle}>{item.title}</Text>
        <Text style={styles.featureDescription}>{item.description}</Text>
      </View>
    </View>
  );

  const renderStat = ({ item }: any) => (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{item.value}</Text>
      <Text style={styles.statLabel}>{item.label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#27ae60" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Proof of Quality</Text>
        </View>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>Quality You Can Trust</Text>
          <Text style={styles.heroSubtitle}>
            We ensure the highest quality standards across all our services
          </Text>
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Our Quality Metrics</Text>
          <FlatList
            data={qualityStats}
            renderItem={renderStat}
            keyExtractor={(item) => item.label}
            numColumns={2}
            scrollEnabled={false}
          />
        </View>

        {/* Features Section */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Quality Features</Text>
          <FlatList
            data={qualityFeatures}
            renderItem={renderQualityFeature}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
          />
        </View>

        {/* Certification Badge */}
        <View style={styles.certificationSection}>
          <View style={styles.certificationBadge}>
            <Text style={styles.certificationIcon}>🏅</Text>
            <Text style={styles.certificationTitle}>Certified Quality Platform</Text>
            <Text style={styles.certificationSubtitle}>
              ISO 9001:2015 Certified Quality Management System
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#27ae60',
  },
  backButton: {
    padding: 8,
    marginTop: 20,
  },
  backIcon: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerRight: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
  },
  statsSection: {
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    margin: 5,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  featuresSection: {
    marginBottom: 30,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  featureIcon: {
    fontSize: 24,
    color: '#ffffff',
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  featureDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
  certificationSection: {
    marginBottom: 30,
  },
  certificationBadge: {
    backgroundColor: '#27ae60',
    borderRadius: 16,
    padding: 25,
    alignItems: 'center',
  },
  certificationIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  certificationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
    textAlign: 'center',
  },
  certificationSubtitle: {
    fontSize: 14,
    color: '#ffffff',
    textAlign: 'center',
    opacity: 0.9,
  },
});

export default ProofOfQualityPage;
