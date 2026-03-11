import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  FlatList,
  TextInput,
} from 'react-native';

interface ChooseServiceProviderPageProps {
  onBack: () => void;
}

interface ServiceProvider {
  id: number;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  experience: string;
  verified: boolean;
  specialties: string[];
  available: boolean;
}

const ChooseServiceProviderPage: React.FC<ChooseServiceProviderPageProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Providers', icon: '🌟' },
    { id: 'restaurant', name: 'Restaurants', icon: '🍽️' },
    { id: 'delivery', name: 'Delivery', icon: '🚚' },
    { id: 'catering', name: 'Catering', icon: '🍱' },
    { id: 'cleaning', name: 'Cleaning', icon: '🧹' },
    { id: 'maintenance', name: 'Maintenance', icon: '🔧' },
  ];

  const serviceProviders: ServiceProvider[] = [
    {
      id: 1,
      name: 'Premium Catering Co.',
      category: 'catering',
      rating: 4.9,
      reviews: 234,
      experience: '10+ Years',
      verified: true,
      specialties: ['Wedding', 'Corporate', 'Birthday'],
      available: true,
    },
    {
      id: 2,
      name: 'Quick Delivery Pro',
      category: 'delivery',
      rating: 4.7,
      reviews: 189,
      experience: '5+ Years',
      verified: true,
      specialties: ['Food Delivery', 'Grocery', 'Package'],
      available: true,
    },
    {
      id: 3,
      name: 'Sparkle Clean Services',
      category: 'cleaning',
      rating: 4.8,
      reviews: 156,
      experience: '8+ Years',
      verified: true,
      specialties: ['Deep Clean', 'Regular', 'Office'],
      available: false,
    },
    {
      id: 4,
      name: 'FixIt Maintenance',
      category: 'maintenance',
      rating: 4.6,
      reviews: 98,
      experience: '15+ Years',
      verified: true,
      specialties: ['Electrical', 'Plumbing', 'HVAC'],
      available: true,
    },
    {
      id: 5,
      name: 'Gourmet Express',
      category: 'restaurant',
      rating: 4.9,
      reviews: 412,
      experience: '12+ Years',
      verified: true,
      specialties: ['Italian', 'Chinese', 'Indian'],
      available: true,
    },
    {
      id: 6,
      name: 'Event Masters',
      category: 'catering',
      rating: 4.8,
      reviews: 267,
      experience: '20+ Years',
      verified: true,
      specialties: ['Large Events', 'Corporate', 'VIP'],
      available: true,
    },
  ];

  const filteredProviders = serviceProviders.filter(provider => {
    const matchesCategory = selectedCategory === 'all' || provider.category === selectedCategory;
    const matchesSearch = provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         provider.specialties.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const renderCategory = ({ item }: any) => (
    <TouchableOpacity
      style={[
        styles.categoryCard,
        selectedCategory === item.id && styles.categoryCardActive
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Text style={styles.categoryIcon}>{item.icon}</Text>
      <Text style={[
        styles.categoryName,
        selectedCategory === item.id && styles.categoryNameActive
      ]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderProvider = ({ item }: { item: ServiceProvider }) => (
    <TouchableOpacity style={styles.providerCard}>
      <View style={styles.providerHeader}>
        <View style={styles.providerInfo}>
          <Text style={styles.providerName}>{item.name}</Text>
          <View style={styles.providerMeta}>
            <View style={styles.ratingContainer}>
              <Text style={styles.rating}>⭐ {item.rating}</Text>
              <Text style={styles.reviews}>({item.reviews} reviews)</Text>
            </View>
            <Text style={styles.experience}>📅 {item.experience}</Text>
          </View>
        </View>
        {item.verified && (
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>✓ Verified</Text>
          </View>
        )}
      </View>
      
      <View style={styles.specialtiesContainer}>
        {item.specialties.map((specialty, index) => (
          <View key={index} style={styles.specialtyTag}>
            <Text style={styles.specialtyText}>{specialty}</Text>
          </View>
        ))}
      </View>
      
      <View style={styles.providerFooter}>
        <TouchableOpacity style={[styles.contactButton, !item.available && styles.contactButtonDisabled]}>
          <Text style={[styles.contactButtonText, !item.available && styles.contactButtonTextDisabled]}>
            {item.available ? 'Contact Now' : 'Unavailable'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.viewProfileButton}>
          <Text style={styles.viewProfileText}>View Profile</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#9b59b6" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Choose Service Provider</Text>
        </View>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchSection}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search providers or services..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#7f8c8d"
          />
        </View>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
        </View>

        {/* Service Providers */}
        <View style={styles.providersSection}>
          <Text style={styles.sectionTitle}>
            {filteredProviders.length} Service Providers Found
          </Text>
          <FlatList
            data={filteredProviders}
            renderItem={renderProvider}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
          />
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
    backgroundColor: '#9b59b6',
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
  searchSection: {
    marginVertical: 20,
  },
  searchInput: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  categoriesSection: {
    marginBottom: 25,
  },
  categoryCard: {
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 15,
    marginRight: 15,
    minWidth: 100,
  },
  categoryCardActive: {
    backgroundColor: '#9b59b6',
  },
  categoryIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  categoryName: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
    fontWeight: '500',
  },
  categoryNameActive: {
    color: '#ffffff',
  },
  providersSection: {
    marginBottom: 30,
  },
  providerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  providerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  providerInfo: {
    flex: 1,
  },
  providerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  providerMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#f39c12',
    marginRight: 5,
  },
  reviews: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  experience: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  verifiedBadge: {
    backgroundColor: '#27ae60',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  verifiedText: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  specialtiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  specialtyTag: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 8,
    marginBottom: 5,
  },
  specialtyText: {
    fontSize: 11,
    color: '#7f8c8d',
  },
  providerFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contactButton: {
    backgroundColor: '#9b59b6',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  contactButtonDisabled: {
    backgroundColor: '#bdc3c7',
  },
  contactButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  contactButtonTextDisabled: {
    color: '#7f8c8d',
  },
  viewProfileButton: {
    borderWidth: 1,
    borderColor: '#9b59b6',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  viewProfileText: {
    color: '#9b59b6',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default ChooseServiceProviderPage;
