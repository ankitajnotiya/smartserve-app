import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TextInput,
  Modal,
  FlatList,
  ActivityIndicator,
  Alert,
} from 'react-native';

interface ServicesPageProps {
  onBack: () => void;
}

interface Service {
  id: number;
  name: string;
  category: string;
  rating: number;
  price: string;
  duration: string;
  image: string;
  provider: string;
  available: boolean;
  description: string;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [servicesList, setServicesList] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [bookedServices, setBookedServices] = useState(1);

  // Fetch services on component mount
  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockData = getMockServices();
      setServicesList(mockData);
    } catch (error) {
      console.error('Error fetching services:', error);
      setServicesList(getMockServices());
    } finally {
      setLoading(false);
    }
  };

  const getMockServices = (): Service[] => {
    return [
      {
        id: 1,
        name: 'Home Cleaning',
        category: 'Cleaning',
        rating: 4.8,
        price: '₹500-800',
        duration: '2-3 hours',
        image: '🧹',
        provider: 'CleanPro Services',
        available: true,
        description: 'Professional home cleaning service with eco-friendly products',
      },
      {
        id: 2,
        name: 'AC Repair',
        category: 'Repair',
        rating: 4.6,
        price: '₹300-600',
        duration: '1-2 hours',
        image: '❄️',
        provider: 'CoolTech Experts',
        available: true,
        description: 'Expert AC repair and maintenance service',
      },
      {
        id: 3,
        name: 'Plumbing Services',
        category: 'Plumbing',
        rating: 4.7,
        price: '₹400-700',
        duration: '1-3 hours',
        image: '🔧',
        provider: 'PipeFix Solutions',
        available: false,
        description: 'Professional plumbing repair and installation',
      },
      {
        id: 4,
        name: 'Electrical Work',
        category: 'Electrical',
        rating: 4.9,
        price: '₹500-1000',
        duration: '2-4 hours',
        image: '⚡',
        provider: 'PowerTech Electricians',
        available: true,
        description: 'Licensed electrical services for home and office',
      },
      {
        id: 5,
        name: 'Car Wash',
        category: 'Automotive',
        rating: 4.5,
        price: '₹200-400',
        duration: '30-60 min',
        image: '🚗',
        provider: 'SparkleWash',
        available: true,
        description: 'Complete car detailing and wash service',
      },
      {
        id: 6,
        name: 'Pest Control',
        category: 'Pest Control',
        rating: 4.4,
        price: '₹600-1200',
        duration: '1-2 visits',
        image: '🦟',
        provider: 'SafeGuard Pest Control',
        available: true,
        description: 'Safe and effective pest control solutions',
      },
    ];
  };

  const handleBookService = (service: Service) => {
    if (!service.available) {
      Alert.alert(
        'Service Unavailable',
        'This service is currently unavailable. Please try again later.',
        [{ text: 'OK' }]
      );
      return;
    }
    
    Alert.alert(
      '🎉 Service Booked!',
      `${service.name} has been successfully booked!`,
      [
        { text: 'OK' },
        { text: 'View Booking', onPress: () => console.log('View booking details') }
      ]
    );
    setBookedServices(bookedServices + 1);
  };

  const categories = [
    { id: 'all', name: 'All', icon: '🔧' },
    { id: 'cleaning', name: 'Cleaning', icon: '🧹' },
    { id: 'repair', name: 'Repair', icon: '🔨' },
    { id: 'maintenance', name: 'Maintenance', icon: '🛠️' },
    { id: 'beauty', name: 'Beauty', icon: '💅' },
    { id: 'health', name: 'Health', icon: '🏥' },
  ];

  const featuredProviders = [
    { id: 1, name: 'CleanPro Services', rating: 4.8, jobs: 1250, logo: '🧹' },
    { id: 2, name: 'CoolTech Experts', rating: 4.6, jobs: 890, logo: '❄️' },
    { id: 3, name: 'PipeFix Solutions', rating: 4.7, jobs: 650, logo: '🔧' },
    { id: 4, name: 'PowerTech Electricians', rating: 4.9, jobs: 430, logo: '⚡' },
  ];

  const renderServiceItem = ({ item }: { item: Service }) => (
    <TouchableOpacity style={styles.serviceCard}>
      <View style={styles.serviceImage}>
        <Text style={styles.serviceImagePlaceholder}>{item.image}</Text>
        {!item.available && (
          <View style={styles.unavailableOverlay}>
            <Text style={styles.unavailableText}>Unavailable</Text>
          </View>
        )}
      </View>
      
      <View style={styles.serviceInfo}>
        <Text style={styles.serviceName}>{item.name}</Text>
        <Text style={styles.providerName}>{item.provider}</Text>
        
        <View style={styles.serviceMeta}>
          <View style={styles.ratingContainer}>
            <Text style={styles.rating}>⭐ {item.rating}</Text>
          </View>
          <Text style={styles.duration}>⏱️ {item.duration}</Text>
        </View>
        
        <View style={styles.pricing}>
          <Text style={styles.price}>💰 {item.price}</Text>
        </View>
        
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
      </View>
      
      <TouchableOpacity 
        style={[styles.bookButton, !item.available && styles.disabledButton]}
        disabled={!item.available}
        onPress={() => handleBookService(item)}
      >
        <Text style={[
          styles.bookButtonText,
          !item.available && styles.disabledButtonText
        ]}>
          {item.available ? 'Book Now' : 'Unavailable'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#9b59b6" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Services</Text>
          <Text style={styles.headerSubtitle}>{bookedServices} Booked</Text>
        </View>
        <TouchableOpacity style={styles.filterButton} onPress={() => setShowFilters(true)}>
          <Text style={styles.filterIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for services..."
            placeholderTextColor="#7f8c8d"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.searchButton}>
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoriesSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryCard,
                selectedCategory === category.id && styles.categoryCardActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text style={[
                styles.categoryName,
                selectedCategory === category.id && styles.categoryNameActive,
              ]}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Featured Providers */}
      <View style={styles.featuredSection}>
        <Text style={styles.sectionTitle}>Featured Providers</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {featuredProviders.map((provider) => (
            <TouchableOpacity key={provider.id} style={styles.providerCard}>
              <View style={styles.providerLogo}>
                <Text style={styles.providerLogoPlaceholder}>{provider.logo}</Text>
              </View>
              <Text style={styles.providerName}>{provider.name}</Text>
              <View style={styles.providerMeta}>
                <Text style={styles.providerRating}>⭐ {provider.rating}</Text>
                <Text style={styles.providerJobs}>{provider.jobs} jobs</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Services List */}
      <View style={styles.servicesSection}>
        <Text style={styles.sectionTitle}>Available Services</Text>
        
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#9b59b6" />
            <Text style={styles.loadingText}>Loading services...</Text>
          </View>
        ) : (
          <FlatList
            data={servicesList}
            renderItem={renderServiceItem}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.servicesListContainer}
          />
        )}
      </View>

      {/* Filter Modal */}
      <Modal
        visible={showFilters}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowFilters(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.filterModal}>
            <View style={styles.filterHeader}>
              <Text style={styles.filterTitle}>Filters</Text>
              <TouchableOpacity onPress={() => setShowFilters(false)}>
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.filterContent}>
              <Text style={styles.filterSectionTitle}>Service Type</Text>
              <TouchableOpacity style={styles.filterOption}>
                <Text style={styles.filterOptionText}>Available Now</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.filterOption}>
                <Text style={styles.filterOptionText}>Top Rated</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.filterOption}>
                <Text style={styles.filterOptionText}>Price: Low to High</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.filterOption}>
                <Text style={styles.filterOptionText}>Price: High to Low</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  headerSubtitle: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
  },
  filterButton: {
    padding: 8,
  },
  filterIcon: {
    fontSize: 18,
    color: '#ffffff',
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#f8f9fa',
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#2c3e50',
  },
  searchButton: {
    backgroundColor: '#9b59b6',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 10,
  },
  searchButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  categoriesSection: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
  },
  categoryCard: {
    alignItems: 'center',
    marginRight: 15,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    backgroundColor: '#f8f9fa',
    minWidth: 70,
  },
  categoryCardActive: {
    backgroundColor: '#9b59b6',
  },
  categoryIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  categoryName: {
    fontSize: 12,
    color: '#7f8c8d',
    fontWeight: '600',
  },
  categoryNameActive: {
    color: '#ffffff',
  },
  featuredSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#f8f9fa',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  providerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginRight: 15,
    width: 140,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    padding: 12,
    alignItems: 'center',
  },
  providerLogo: {
    width: 50,
    height: 50,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  providerLogoPlaceholder: {
    fontSize: 20,
  },
  providerMeta: {
    alignItems: 'center',
  },
  providerRating: {
    fontSize: 12,
    color: '#f39c12',
    fontWeight: '600',
    marginBottom: 2,
  },
  providerJobs: {
    fontSize: 10,
    color: '#7f8c8d',
  },
  servicesSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#ffffff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#7f8c8d',
  },
  servicesListContainer: {
    paddingBottom: 20,
  },
  serviceCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    padding: 15,
  },
  serviceImage: {
    height: 80,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceImagePlaceholder: {
    fontSize: 24,
  },
  unavailableOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unavailableText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  serviceInfo: {
    marginBottom: 12,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  providerName: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  serviceMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 12,
    color: '#f39c12',
    fontWeight: '600',
  },
  duration: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  pricing: {
    marginBottom: 8,
  },
  price: {
    fontSize: 14,
    color: '#27ae60',
    fontWeight: 'bold',
  },
  description: {
    fontSize: 12,
    color: '#7f8c8d',
    lineHeight: 16,
  },
  bookButton: {
    backgroundColor: '#9b59b6',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#bdc3c7',
  },
  bookButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  disabledButtonText: {
    color: '#7f8c8d',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterModal: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    maxHeight: '60%',
    width: '90%',
    maxWidth: 400,
    position: 'absolute',
    top: '20%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  closeIcon: {
    fontSize: 20,
    color: '#7f8c8d',
  },
  filterContent: {
    flex: 1,
  },
  filterSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 10,
  },
  filterOption: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  filterOptionText: {
    fontSize: 14,
    color: '#2c3e50',
  },
});

export default ServicesPage;
