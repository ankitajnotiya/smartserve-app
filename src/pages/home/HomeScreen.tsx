import React, { useState } from 'react';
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
  Dimensions,
  Animated,
} from 'react-native';

// Import service pages
import OrderManagementPage from '../OrderManagementPage';
import InventoryControlPage from '../InventoryControlPage';
import StaffManagementPage from '../StaffManagementPage';
import PaymentProcessingPage from '../PaymentProcessingPage';
import AnalyticsReportsPage from '../AnalyticsReportsPage';
import MenuManagementPage from '../MenuManagementPage';
import TableReservationPage from '../TableReservationPage';
import CustomerSupportPage from '../CustomerSupportPage';
import CustomerAppPage from '../CustomerAppPage';

// Import Super App pages
import FoodPage from '../features/FoodPage';
import ShopPage from '../features/ShopPage';
import JobsPage from '../features/JobsPage';
import ServicesPage from '../features/ServicesPage';
import ProofOfQualityPage from '../features/ProofOfQualityPage';
import ChooseServiceProviderPage from '../features/ChooseServiceProviderPage';

// Import menu pages
import AccountPage from '../AccountPage';
import ProfilePage from '../ProfilePage';
import ReviewsPage from '../ReviewsPage';

// Import Footer component
import Footer from '../../components/layout/Footer';

// Import About page
import AboutPage from '../AboutPage';
import PrivacyPolicyPage from '../PrivacyPolicyPage';
import TermsConditionsPage from '../TermsConditionsPage';
import ContactUsPage from '../ContactUsPage';

// Icon components
const ProfileIcon = ({ size = 40, color = '#000' }) => (
  <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ fontSize: size * 0.6, color }}>👤</Text>
  </View>
);

interface HomeScreenProps {
  onNavigateToAuth?: () => void;
}

type ServicePage = 'order' | 'inventory' | 'staff' | 'payment' | 'analytics' | 'menu' | 'reservation' | 'customerapp' | 'support' | 'about' | 'privacy' | 'terms' | 'contact' | 'account' | 'profile' | 'reviews' | 'food' | 'shop' | 'jobs' | 'services' | 'proofOfQuality' | 'chooseServiceProvider' | null;

const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigateToAuth,
}) => {
  const [currentServicePage, setCurrentServicePage] = useState<ServicePage>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [selectedService, setSelectedService] = useState('food');
  const [fabAnimation] = useState(new Animated.Value(0));

  const handleServiceCardPress = (service: ServicePage) => {
    setCurrentServicePage(service);
  };

  const handleServiceSwitcherPress = (service: string) => {
    setSelectedService(service);
    // Navigate to the respective page
    switch (service) {
      case 'food':
        setCurrentServicePage('food');
        break;
      case 'shop':
        setCurrentServicePage('shop');
        break;
      case 'jobs':
        setCurrentServicePage('jobs');
        break;
      case 'services':
        setCurrentServicePage('services');
        break;
    }
  };

  const handleAboutPress = () => {
    setCurrentServicePage('about');
  };

  const handlePrivacyPress = () => {
    setCurrentServicePage('privacy');
  };

  const handleTermsPress = () => {
    setCurrentServicePage('terms');
  };

  const handleContactPress = () => {
    setCurrentServicePage('contact');
  };

  const handleBackToHome = () => {
    setCurrentServicePage(null);
  };

  const handleMenuPress = () => {
    setShowMenu(true);
  };

  const handleMenuClose = () => {
    setShowMenu(false);
  };

  const handleProfilePress = () => {
    setShowMenu(false);
    setCurrentServicePage('profile');
  };

  const handleBankAccountPress = () => {
    setShowMenu(false);
    setCurrentServicePage('account');
  };

  const handleReviewsPress = () => {
    setShowMenu(false);
    setCurrentServicePage('reviews');
  };

  const handleLogoutPress = () => {
    setShowMenu(false);
    // Handle logout
    if (onNavigateToAuth) {
      onNavigateToAuth();
    }
  };

  // Render service pages
  if (currentServicePage === 'order') {
    return <OrderManagementPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'inventory') {
    return <InventoryControlPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'staff') {
    return <StaffManagementPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'payment') {
    return <PaymentProcessingPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'analytics') {
    return <AnalyticsReportsPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'menu') {
    return <MenuManagementPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'reservation') {
    return <TableReservationPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'customerapp') {
    return <CustomerAppPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'support') {
    return <CustomerSupportPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'about') {
    return <AboutPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'privacy') {
    return <PrivacyPolicyPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'terms') {
    return <TermsConditionsPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'contact') {
    return <ContactUsPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'account') {
    return <AccountPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'profile') {
    return <ProfilePage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'reviews') {
    return <ReviewsPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'food') {
    return <FoodPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'shop') {
    return <ShopPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'jobs') {
    return <JobsPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'services') {
    return <ServicesPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'proofOfQuality') {
    return <ProofOfQualityPage onBack={handleBackToHome} />;
  }
  if (currentServicePage === 'chooseServiceProvider') {
    return <ChooseServiceProviderPage onBack={handleBackToHome} />;
  }
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Navigation Bar - Fixed at top */}
        <View style={styles.navbar}>
          <View style={styles.navLeft}>
            <Text style={styles.logo}>CareerBridge</Text>
          </View>
          <View style={styles.navRight}>
            <TouchableOpacity style={styles.profileButton} onPress={onNavigateToAuth}>
              <ProfileIcon size={35} color="#947550" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuButton} onPress={handleMenuPress}>
              <Text style={styles.menuIcon}>⋮</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>
            <Text style={styles.titlePart1}>SmartServe</Text>
            <Text style={styles.titlePart2}> RMS</Text>
          </Text>
          <Text style={styles.heroSubtitle}>
            Complete Restaurant Management Solution for Modern Businesses
          </Text>
          <Text style={styles.heroDescription}>
            Manage orders, inventory, staff, and customers from one powerful dashboard
            Increase efficiency, reduce errors, and grow your restaurant faster.
          </Text>
          
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search for Food, Products, or Jobs..."
              placeholderTextColor="#7f8c8d"
            />
            <TouchableOpacity style={styles.searchButton}>
              <Text style={styles.searchButtonText}>Search</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Service Switcher Navigation */}
        <View style={styles.serviceSwitcher}>
          <TouchableOpacity 
            style={[styles.serviceIcon, selectedService === 'food' && styles.serviceIconActive]}
            onPress={() => handleServiceSwitcherPress('food')}
          >
            <Text style={[styles.serviceIconEmoji, selectedService === 'food' && styles.serviceIconEmojiActive]}>🍔</Text>
            <Text style={[styles.serviceIconText, selectedService === 'food' && styles.serviceIconTextActive]}>Food</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.serviceIcon, selectedService === 'jobs' && styles.serviceIconActive]}
            onPress={() => handleServiceSwitcherPress('jobs')}
          >
            <Text style={[styles.serviceIconEmoji, selectedService === 'jobs' && styles.serviceIconEmojiActive]}>💼</Text>
            <Text style={[styles.serviceIconText, selectedService === 'jobs' && styles.serviceIconTextActive]}>Jobs</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.serviceIcon, selectedService === 'services' && styles.serviceIconActive]}
            onPress={() => handleServiceSwitcherPress('services')}
          >
            <Text style={[styles.serviceIconEmoji, selectedService === 'services' && styles.serviceIconEmojiActive]}>🔧</Text>
            <Text style={[styles.serviceIconText, selectedService === 'services' && styles.serviceIconTextActive]}>Services</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.serviceIcon, selectedService === 'shop' && styles.serviceIconActive]}
            onPress={() => handleServiceSwitcherPress('shop')}
          >
            <Text style={[styles.serviceIconEmoji, selectedService === 'shop' && styles.serviceIconEmojiActive]}>🛍️</Text>
            <Text style={[styles.serviceIconText, selectedService === 'shop' && styles.serviceIconTextActive]}>Shop</Text>
          </TouchableOpacity>
        </View>

        {/* Marketplace Highlights */}
        <View style={styles.marketplaceSection}>
          <Text style={styles.marketplaceTitle}>Marketplace Highlights</Text>
          
          {selectedService === 'food' && (
            <View>
              <Text style={styles.sectionTitle}>Restaurants Near You</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
                <TouchableOpacity style={styles.restaurantCard}>
                  <View style={styles.restaurantImage}>
                    <Text style={styles.restaurantImagePlaceholder}>🍕</Text>
                  </View>
                  <Text style={styles.restaurantName}>Pizza Palace</Text>
                  <View style={styles.restaurantMeta}>
                    <Text style={styles.rating}>⭐ 4.8</Text>
                    <Text style={styles.deliveryTime}>25-30 min</Text>
                  </View>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.restaurantCard}>
                  <View style={styles.restaurantImage}>
                    <Text style={styles.restaurantImagePlaceholder}>🍜</Text>
                  </View>
                  <Text style={styles.restaurantName}>Noodle House</Text>
                  <View style={styles.restaurantMeta}>
                    <Text style={styles.rating}>⭐ 4.6</Text>
                    <Text style={styles.deliveryTime}>20-25 min</Text>
                  </View>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.restaurantCard}>
                  <View style={styles.restaurantImage}>
                    <Text style={styles.restaurantImagePlaceholder}>🍔</Text>
                  </View>
                  <Text style={styles.restaurantName}>Burger Barn</Text>
                  <View style={styles.restaurantMeta}>
                    <Text style={styles.rating}>⭐ 4.7</Text>
                    <Text style={styles.deliveryTime}>15-20 min</Text>
                  </View>
                </TouchableOpacity>
              </ScrollView>
            </View>
          )}
          
          {selectedService === 'shop' && (
            <View>
              <Text style={styles.sectionTitle}>Deals of the Day</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
                <TouchableOpacity style={styles.productCard}>
                  <View style={styles.productImage}>
                    <Text style={styles.productImagePlaceholder}>📱</Text>
                  </View>
                  <Text style={styles.productName}>Smartphone Pro</Text>
                  <Text style={styles.productPrice}>₹29,999</Text>
                  <Text style={styles.productDiscount}>30% OFF</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.productCard}>
                  <View style={styles.productImage}>
                    <Text style={styles.productImagePlaceholder}>👕</Text>
                  </View>
                  <Text style={styles.productName}>Premium T-Shirt</Text>
                  <Text style={styles.productPrice}>₹499</Text>
                  <Text style={styles.productDiscount}>50% OFF</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.productCard}>
                  <View style={styles.productImage}>
                    <Text style={styles.productImagePlaceholder}>👟</Text>
                  </View>
                  <Text style={styles.productName}>Sports Shoes</Text>
                  <Text style={styles.productPrice}>₹2,999</Text>
                  <Text style={styles.productDiscount}>40% OFF</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          )}
          
          {selectedService === 'jobs' && (
            <View>
              <Text style={styles.sectionTitle}>Trending Jobs</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
                <TouchableOpacity style={styles.jobCard}>
                  <View style={styles.companyLogo}>
                    <Text style={styles.companyLogoPlaceholder}>🏢</Text>
                  </View>
                  <Text style={styles.jobTitle}>Senior Developer</Text>
                  <Text style={styles.companyName}>Tech Corp</Text>
                  <TouchableOpacity style={styles.applyButton}>
                    <Text style={styles.applyButtonText}>Apply Now</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.jobCard}>
                  <View style={styles.companyLogo}>
                    <Text style={styles.companyLogoPlaceholder}>🚀</Text>
                  </View>
                  <Text style={styles.jobTitle}>Product Manager</Text>
                  <Text style={styles.companyName}>StartupHub</Text>
                  <TouchableOpacity style={styles.applyButton}>
                    <Text style={styles.applyButtonText}>Apply Now</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.jobCard}>
                  <View style={styles.companyLogo}>
                    <Text style={styles.companyLogoPlaceholder}>🎨</Text>
                  </View>
                  <Text style={styles.jobTitle}>UI Designer</Text>
                  <Text style={styles.companyName}>Design Studio</Text>
                  <TouchableOpacity style={styles.applyButton}>
                    <Text style={styles.applyButtonText}>Apply Now</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              </ScrollView>
            </View>
          )}
          
          {selectedService === 'services' && (
            <View>
              <Text style={styles.sectionTitle}>Popular Services</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
                <TouchableOpacity style={styles.serviceCard}>
                  <View style={styles.serviceImage}>
                    <Text style={styles.serviceImagePlaceholder}>🔧</Text>
                  </View>
                  <Text style={styles.serviceName}>Home Repair</Text>
                  <Text style={styles.servicePrice}>₹299/hr</Text>
                  <Text style={styles.serviceRating}>⭐ 4.9</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.serviceCard}>
                  <View style={styles.serviceImage}>
                    <Text style={styles.serviceImagePlaceholder}>💇</Text>
                  </View>
                  <Text style={styles.serviceName}>Beauty Salon</Text>
                  <Text style={styles.servicePrice}>₹199/session</Text>
                  <Text style={styles.serviceRating}>⭐ 4.8</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.serviceCard}>
                  <View style={styles.serviceImage}>
                    <Text style={styles.serviceImagePlaceholder}>🚗</Text>
                  </View>
                  <Text style={styles.serviceName}>Car Wash</Text>
                  <Text style={styles.servicePrice}>₹149/wash</Text>
                  <Text style={styles.serviceRating}>⭐ 4.7</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          )}
        </View>

        {/* How It Works Section */}
        <View style={styles.howItWorksSection}>
          <Text style={styles.howItWorksTitle}>Need Something Done?</Text>
          <Text style={styles.howItWorksSubtitle}>
            Find the perfect restaurant management solution for your business needs
          </Text>
          <Text style={styles.howItWorksSubSubtitle}>
            Streamline operations, boost efficiency, and grow your restaurant with our comprehensive tools
          </Text>
          
          <View style={styles.howItWorksIcons}>
            <TouchableOpacity 
              style={styles.iconItem}
              onPress={() => setCurrentServicePage('proofOfQuality')}
            >
              <Text style={styles.howItWorksIcon}>💼</Text>
              <Text style={styles.iconTitle}>Proof of Quality</Text>
              <Text style={styles.iconSubtitle}>Verified solutions</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.iconItem}
              onPress={() => setCurrentServicePage('chooseServiceProvider')}
            >
              <Text style={styles.howItWorksIcon}>👨‍💼</Text>
              <Text style={styles.iconTitle}>Choose Service Provider</Text>
              <Text style={styles.iconSubtitle}>Expert partners</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.iconItem}
              onPress={() => setCurrentServicePage('payment')}
            >
              <Text style={styles.howItWorksIcon}>💳</Text>
              <Text style={styles.iconTitle}>Pay Safely</Text>
              <Text style={styles.iconSubtitle}>Secure payments</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.iconItem}
              onPress={() => setCurrentServicePage('support')}
            >
              <Text style={styles.howItWorksIcon}>🎧</Text>
              <Text style={styles.iconTitle}>We're Here to Help</Text>
              <Text style={styles.iconSubtitle}>24/7 support</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Partners Section */}
        <View style={styles.partnersSection}>
          <Text style={styles.partnersTitle}>Our Trusted Partners</Text>
          <Text style={styles.partnersSubtitle}>Leading restaurant technology providers</Text>
          
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.partnersScrollContainer}
          >
            <TouchableOpacity style={styles.partnerCard}>
              <Text style={styles.partnerCardTitle}>Toast POS</Text>
              <Text style={styles.partnerCardSubtitle}>All-in-one restaurant platform</Text>
              <Text style={styles.partnerLink}>www.toasttab.com</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.partnerCard}>
              <Text style={styles.partnerCardTitle}>Square</Text>
              <Text style={styles.partnerCardSubtitle}>Complete business solutions</Text>
              <Text style={styles.partnerLink}>www.squareup.com</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.partnerCard}>
              <Text style={styles.partnerCardTitle}>Lightspeed</Text>
              <Text style={styles.partnerCardSubtitle}>Smart POS technology</Text>
              <Text style={styles.partnerLink}>www.lightspeedhq.com</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.partnerCard}>
              <Text style={styles.partnerCardTitle}>Revel Systems</Text>
              <Text style={styles.partnerCardSubtitle}>Enterprise POS solutions</Text>
              <Text style={styles.partnerLink}>www.revelsystems.com</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.partnerCard}>
              <Text style={styles.partnerCardTitle}>ShopKeep</Text>
              <Text style={styles.partnerCardSubtitle}>Simple POS for small business</Text>
              <Text style={styles.partnerLink}>www.shopkeep.com</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.partnerCard}>
              <Text style={styles.partnerCardTitle}>Clover</Text>
              <Text style={styles.partnerCardSubtitle}>Modern POS solutions</Text>
              <Text style={styles.partnerLink}>www.clover.com</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.partnerCard}>
              <Text style={styles.partnerCardTitle}>TouchBistro</Text>
              <Text style={styles.partnerCardSubtitle}>iPad restaurant POS</Text>
              <Text style={styles.partnerLink}>www.touchbistro.com</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        <Footer 
          onAboutPress={handleAboutPress}
          onPrivacyPress={handlePrivacyPress}
          onTermsPress={handleTermsPress}
          onContactPress={handleContactPress}
        />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabIcon}>🛒</Text>
        <View style={styles.fabBadge}>
          <Text style={styles.fabBadgeText}>3</Text>
        </View>
      </TouchableOpacity>

      {/* Three Dot Menu Modal */}
      <Modal
        visible={showMenu}
        transparent={true}
        animationType="fade"
        onRequestClose={handleMenuClose}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={handleMenuClose}
        >
          <View style={styles.menuContainer}>
            <TouchableOpacity style={styles.menuItem} onPress={handleProfilePress}>
              <Text style={styles.menuItemText}>Profile</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.menuItem} onPress={handleBankAccountPress}>
              <Text style={styles.menuItemText}>Bank Account</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.menuItem} onPress={handleReviewsPress}>
              <Text style={styles.menuItemText}>Reviews</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.menuItem} onPress={handleLogoutPress}>
              <Text style={styles.menuItemText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginTop: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
  },
  navLeft: {
    flex: 1,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  navCenter: {
    flex: 2,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navLink: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  navRight: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 8,
  },
  profileButton: {
    padding: 4,
  },
  menuButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
  },
  menuIcon: {
    fontSize: 20,
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  hero: {
    paddingHorizontal: 20,
    paddingVertical: 60,
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 40,
  },
  titlePart1: {
    color: '#947550',
  },
  titlePart2: {
    color: '#2c3e50',
  },
  heroSubtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 16,
  },
  heroDescription: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
    maxWidth: 600,
  },
  searchContainer: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 500,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#2c3e50',
  },
  searchButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#947550',
    borderRadius: 8,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  servicesSection: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    backgroundColor: '#ffffff',
    marginTop: 20,
  },
  servicesTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 12,
  },
  servicesDescription: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
    maxWidth: 800,
    alignSelf: 'center',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  serviceCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    marginBottom: 8,
    transform: [{ translateY: 0 }],
    minHeight: 140,
  },
  serviceIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  serviceTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 6,
    textAlign: 'center',
  },
  serviceDescription: {
    fontSize: 11,
    color: '#7f8c8d',
    textAlign: 'center',
    lineHeight: 14,
  },
  howItWorksSection: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    backgroundColor: '#f8f9fa',
  },
  howItWorksTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 12,
  },
  howItWorksSubtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 24,
    maxWidth: 800,
    alignSelf: 'center',
  },
  howItWorksSubSubtitle: {
    fontSize: 14,
    color: '#95a5a6',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 20,
    maxWidth: 800,
    alignSelf: 'center',
  },
  howItWorksIcons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  iconItem: {
    alignItems: 'center',
    width: '48%',
    marginVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    paddingVertical: 15,
  },
  howItWorksIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  iconTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2c3e50',
    textAlign: 'center',
  },
  iconSubtitle: {
    fontSize: 9,
    color: '#7f8c8d',
    textAlign: 'center',
    marginTop: 1,
  },
  partnersSection: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    backgroundColor: '#ffffff',
  },
  partnersTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 12,
  },
  partnersSubtitle: {
    fontSize: 18,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
    maxWidth: 800,
    alignSelf: 'center',
  },
  partnersScrollContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
  },
  partnerCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 15,
    width: 300,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
    borderWidth: 2,
    borderColor: '#947550',
  },
  partnerCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
    textAlign: 'center',
  },
  partnerCardSubtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 18,
  },
  partnerLink: {
    fontSize: 12,
    color: '#947550',
    textAlign: 'center',
    fontWeight: '600',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 50,
  },
  menuContainer: {
    backgroundColor: '#ffffff',
    borderBottomLeftRadius: 20,
    borderTopLeftRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    width: 250,
    height: '100%',
    shadowColor: '#000',
    shadowOffset: {
      width: -2,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuItemText: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
  },
  // Service Switcher Styles
  serviceSwitcher: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  serviceIcon: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: 'transparent',
    minWidth: 70,
  },
  serviceIconActive: {
    backgroundColor: '#947550',
  },
  serviceIconEmoji: {
    fontSize: 22,
    marginBottom: 2,
  },
  serviceIconEmojiActive: {
    color: '#ffffff',
  },
  serviceIconText: {
    fontSize: 10,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  serviceIconTextActive: {
    color: '#ffffff',
  },
  // Marketplace Styles
  marketplaceSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#ffffff',
  },
  marketplaceTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 12,
  },
  horizontalScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  // Restaurant Cards
  restaurantCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginRight: 15,
    width: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  restaurantImage: {
    height: 100,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  restaurantImagePlaceholder: {
    fontSize: 32,
  },
  restaurantName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
    paddingHorizontal: 4,
  },
  restaurantMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  rating: {
    fontSize: 12,
    color: '#f39c12',
    fontWeight: '600',
  },
  deliveryTime: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  // Product Cards
  productCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginRight: 15,
    width: 140,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productImage: {
    height: 120,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  productImagePlaceholder: {
    fontSize: 32,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
    paddingHorizontal: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#947550',
    marginBottom: 2,
    paddingHorizontal: 4,
  },
  productDiscount: {
    fontSize: 12,
    color: '#e74c3c',
    fontWeight: '600',
    paddingHorizontal: 4,
  },
  // Job Cards
  jobCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginRight: 15,
    width: 180,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    padding: 12,
  },
  companyLogo: {
    height: 60,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  companyLogoPlaceholder: {
    fontSize: 24,
  },
  jobTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  companyName: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  applyButton: {
    backgroundColor: '#947550',
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  applyButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  // Service Cards
  serviceCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginRight: 15,
    width: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  serviceImage: {
    height: 80,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  serviceImagePlaceholder: {
    fontSize: 28,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
    paddingHorizontal: 4,
  },
  servicePrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#947550',
    marginBottom: 2,
    paddingHorizontal: 4,
  },
  serviceRating: {
    fontSize: 12,
    color: '#f39c12',
    fontWeight: '600',
    paddingHorizontal: 4,
  },
  // Floating Action Button
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#947550',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  fabIcon: {
    fontSize: 24,
  },
  fabBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#e74c3c',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
