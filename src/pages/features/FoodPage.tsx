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
  Image,
} from 'react-native';

interface FoodPageProps {
  onBack: () => void;
}

interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: string;
  image: string;
  promo: string;
  distance: string;
}

const FoodPage: React.FC<FoodPageProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [restaurantsList, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(false);
  const [cartItems, setCartItems] = useState(2);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [orderStep, setOrderStep] = useState(1); // 1: items, 2: details, 3: payment
  const [orderDetails, setOrderDetails] = useState({
    name: '',
    phone: '',
    address: '',
    deliveryType: 'delivery' as 'delivery' | 'pickup',
    paymentMethod: 'cod' as 'cod' | 'online',
    items: [] as Array<{name: string, price: number, quantity: number}>,
    totalPrice: 0
  });

  // Fetch restaurants on component mount and search
  useEffect(() => {
    fetchRestaurants();
  }, [searchQuery, selectedCategory]); // Trigger on search and filter change

  const fetchRestaurants = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      const allMockRestaurants = getMockRestaurants();
      
      // Filter restaurants based on search query and category
      let filteredRestaurants = allMockRestaurants;
      
      // Apply search filter
      if (searchQuery) {
        filteredRestaurants = filteredRestaurants.filter(restaurant => 
          restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      
      // Apply category filter
      if (selectedCategory !== 'all') {
        filteredRestaurants = filteredRestaurants.filter(restaurant => {
          switch (selectedCategory) {
            case 'pizza':
              return restaurant.cuisine.toLowerCase().includes('pizza');
            case 'burger':
              return restaurant.cuisine.toLowerCase().includes('burger');
            case 'chinese':
              return restaurant.cuisine.toLowerCase().includes('chinese');
            case 'indian':
              return restaurant.cuisine.toLowerCase().includes('indian');
            case 'desserts':
              return restaurant.cuisine.toLowerCase().includes('desserts');
            default:
              return true;
          }
        });
      }
      
      setRestaurants(filteredRestaurants);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
      setRestaurants(getMockRestaurants());
    } finally {
      setLoading(false);
    }
  };

  const getMockRestaurants = (): Restaurant[] => {
    return [
      {
        id: 1,
        name: 'Pizza Palace',
        cuisine: 'Italian, Pizza',
        rating: 4.8,
        deliveryTime: '25-30 min',
        deliveryFee: '₹40',
        image: '🍕',
        promo: '50% OFF',
        distance: '2.3 km',
      },
      {
        id: 2,
        name: 'Burger Barn',
        cuisine: 'American, Burger',
        rating: 4.7,
        deliveryTime: '15-20 min',
        deliveryFee: '₹30',
        image: '🍔',
        promo: 'Buy 1 Get 1',
        distance: '1.8 km',
      },
      {
        id: 3,
        name: 'Noodle House',
        cuisine: 'Chinese, Asian',
        rating: 4.6,
        deliveryTime: '20-25 min',
        deliveryFee: '₹35',
        image: '🍜',
        promo: 'Free Delivery',
        distance: '3.1 km',
      },
      {
        id: 4,
        name: 'Spice Garden',
        cuisine: 'Indian, North Indian',
        rating: 4.9,
        deliveryTime: '30-35 min',
        deliveryFee: '₹45',
        image: '🍛',
        promo: '20% OFF',
        distance: '4.2 km',
      },
      {
        id: 5,
        name: 'Sweet Dreams',
        cuisine: 'Desserts, Bakery',
        rating: 4.5,
        deliveryTime: '25-30 min',
        deliveryFee: '₹25',
        image: '🍰',
        promo: 'Special Offer',
        distance: '1.5 km',
      },
    ];
  };

  const handleAddToCart = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
    // Add sample items to cart
    const sampleItems = [
      { name: `${restaurant.name} Special`, price: 299, quantity: 1 },
      { name: `${restaurant.name} Combo`, price: 199, quantity: 2 }
    ];
    const totalPrice = sampleItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    setOrderDetails(prev => ({
      ...prev,
      items: sampleItems,
      totalPrice
    }));
    setShowOrderModal(true);
    setOrderStep(1);
  };

  const handlePlaceOrder = () => {
    Alert.alert(
      '🎉 Order Placed Successfully!',
      `Your order from ${selectedRestaurant?.name} has been placed. Order ID: #${Math.floor(Math.random() * 10000)}`,
      [
        { text: 'Track Order', onPress: () => {
          setShowOrderModal(false);
          setOrderStep(1);
        }},
        { text: 'OK', onPress: () => {
          setShowOrderModal(false);
          setOrderStep(1);
        }}
      ]
    );
  };

  const categories = [
    { id: 'all', name: 'All', icon: '🍽️' },
    { id: 'pizza', name: 'Pizza', icon: '🍕' },
    { id: 'burger', name: 'Burger', icon: '🍔' },
    { id: 'chinese', name: 'Chinese', icon: '🍜' },
    { id: 'indian', name: 'Indian', icon: '🍛' },
    { id: 'desserts', name: 'Desserts', icon: '🍰' },
  ];

  const renderRestaurantItem = ({ item }: { item: Restaurant }) => (
    <TouchableOpacity style={styles.restaurantCard}>
      <View style={styles.restaurantImage}>
        <Text style={styles.restaurantImagePlaceholder}>{item.image}</Text>
        {item.promo && (
          <View style={styles.promoBadge}>
            <Text style={styles.promoText}>{item.promo}</Text>
          </View>
        )}
      </View>
      
      <Text style={styles.restaurantName}>{item.name}</Text>
      <View style={styles.restaurantMeta}>
        <Text style={styles.rating}>⭐ {item.rating}</Text>
        <Text style={styles.deliveryTime}>{item.deliveryTime}</Text>
      </View>
      
      <View style={styles.deliveryInfo}>
        <Text style={styles.deliveryFee}>💰 {item.deliveryFee}</Text>
        <Text style={styles.distance}>📍 {item.distance}</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.addToCartButton}
        onPress={() => handleAddToCart(item)}
      >
        <Text style={styles.addToCartText}>Order Now</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#e23744" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Food Delivery</Text>
          <Text style={styles.headerSubtitle}>Deliver to: Home</Text>
        </View>
        <TouchableOpacity style={styles.cartButton}>
          <Text style={styles.cartIcon}>🛒</Text>
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{cartItems}</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for restaurants or dishes..."
            placeholderTextColor="#7f8c8d"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.filterButton} onPress={() => setShowFilters(true)}>
            <Text style={styles.filterIcon}>⚙️</Text>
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

      {/* Featured Banner */}
      <View style={styles.bannerSection}>
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>🎉 Special Offer</Text>
          <Text style={styles.bannerSubtitle}>Get 50% OFF on your first order</Text>
          <Text style={styles.bannerCode}>Use code: FIRST50</Text>
        </View>
      </View>

      {/* Restaurants List */}
      <View style={styles.restaurantsSection}>
        <Text style={styles.sectionTitle}>Popular Restaurants</Text>
        
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#e23744" />
            <Text style={styles.loadingText}>Loading restaurants...</Text>
          </View>
        ) : (
          <FlatList
            horizontal
            data={restaurantsList}
            renderItem={renderRestaurantItem}
            keyExtractor={(item) => item.id.toString()}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.restaurantsListContainer}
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
              <Text style={styles.filterSectionTitle}>Sort By</Text>
              <TouchableOpacity style={styles.filterOption}>
                <Text style={styles.filterOptionText}>Delivery Time</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.filterOption}>
                <Text style={styles.filterOptionText}>Rating</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.filterOption}>
                <Text style={styles.filterOptionText}>Delivery Fee</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Order Modal */}
      <Modal
        visible={showOrderModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowOrderModal(false)}
      >
        <View style={styles.orderModalOverlay}>
          <View style={styles.orderModal}>
            <View style={styles.orderHeader}>
              <TouchableOpacity onPress={() => setShowOrderModal(false)}>
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>
              <Text style={styles.orderTitle}>
                {orderStep === 1 && 'Order Items'}
                {orderStep === 2 && 'Delivery Details'}
                {orderStep === 3 && 'Payment'}
              </Text>
              <View style={styles.orderSteps}>
                {[1, 2, 3].map((step) => (
                  <View 
                    key={step}
                    style={[
                      styles.stepDot,
                      orderStep >= step && styles.stepDotActive
                    ]}
                  />
                ))}
              </View>
            </View>
            
            {/* Step 1: Order Items */}
            {orderStep === 1 && selectedRestaurant && (
              <View style={styles.orderContent}>
                <View style={styles.restaurantInfo}>
                  <Text style={styles.restaurantName}>{selectedRestaurant.name}</Text>
                  <Text style={styles.restaurantMeta}>⭐ {selectedRestaurant.rating} • {selectedRestaurant.deliveryTime}</Text>
                </View>
                
                <View style={styles.orderItems}>
                  <Text style={styles.sectionTitle}>Order Items</Text>
                  {orderDetails.items.map((item, index) => (
                    <View key={index} style={styles.orderItem}>
                      <View style={styles.itemInfo}>
                        <Text style={styles.itemName}>{item.name}</Text>
                        <Text style={styles.itemPrice}>₹{item.price}</Text>
                      </View>
                      <View style={styles.itemQuantity}>
                        <Text style={styles.quantityText}>Qty: {item.quantity}</Text>
                        <Text style={styles.itemTotal}>₹{item.price * item.quantity}</Text>
                      </View>
                    </View>
                  ))}
                </View>
                
                <View style={styles.orderSummary}>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Subtotal</Text>
                    <Text style={styles.summaryValue}>₹{orderDetails.totalPrice}</Text>
                  </View>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Delivery Fee</Text>
                    <Text style={styles.summaryValue}>₹{selectedRestaurant.deliveryFee.replace('₹', '')}</Text>
                  </View>
                  <View style={styles.summaryRowTotal}>
                    <Text style={styles.summaryLabelTotal}>Total</Text>
                    <Text style={styles.summaryValueTotal}>₹{orderDetails.totalPrice + parseInt(selectedRestaurant.deliveryFee.replace('₹', ''))}</Text>
                  </View>
                </View>
                
                <TouchableOpacity 
                  style={styles.nextButton}
                  onPress={() => setOrderStep(2)}
                >
                  <Text style={styles.nextButtonText}>Proceed to Delivery</Text>
                </TouchableOpacity>
              </View>
            )}
            
            {/* Step 2: Delivery Details */}
            {orderStep === 2 && (
              <View style={styles.orderContent}>
                <Text style={styles.sectionTitle}>Delivery Information</Text>
                
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Full Name</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your name"
                    value={orderDetails.name}
                    onChangeText={(text) => setOrderDetails(prev => ({...prev, name: text}))}
                  />
                </View>
                
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Phone Number</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your phone number"
                    value={orderDetails.phone}
                    onChangeText={(text) => setOrderDetails(prev => ({...prev, phone: text}))}
                    keyboardType="phone-pad"
                  />
                </View>
                
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Delivery Address</Text>
                  <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Enter your delivery address"
                    value={orderDetails.address}
                    onChangeText={(text) => setOrderDetails(prev => ({...prev, address: text}))}
                    multiline
                    numberOfLines={3}
                  />
                </View>
                
                <View style={styles.deliveryTypeSection}>
                  <Text style={styles.sectionTitle}>Delivery Type</Text>
                  <View style={styles.deliveryOptions}>
                    <TouchableOpacity 
                      style={[
                        styles.deliveryOption,
                        orderDetails.deliveryType === 'delivery' && styles.deliveryOptionActive
                      ]}
                      onPress={() => setOrderDetails(prev => ({...prev, deliveryType: 'delivery'}))}
                    >
                      <Text style={[
                        styles.deliveryOptionText,
                        orderDetails.deliveryType === 'delivery' && styles.deliveryOptionActiveText
                      ]}>🏠 Delivery</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[
                        styles.deliveryOption,
                        orderDetails.deliveryType === 'pickup' && styles.deliveryOptionActive
                      ]}
                      onPress={() => setOrderDetails(prev => ({...prev, deliveryType: 'pickup'}))}
                    >
                      <Text style={[
                        styles.deliveryOptionText,
                        orderDetails.deliveryType === 'pickup' && styles.deliveryOptionActiveText
                      ]}>🏪 Pickup</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                
                <View style={styles.buttonRow}>
                  <TouchableOpacity 
                    style={styles.backButton}
                    onPress={() => setOrderStep(1)}
                  >
                    <Text style={styles.backButtonText}>Back</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.nextButton}
                    onPress={() => setOrderStep(3)}
                  >
                    <Text style={styles.nextButtonText}>Proceed to Payment</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            
            {/* Step 3: Payment */}
            {orderStep === 3 && (
              <View style={styles.orderContent}>
                <Text style={styles.sectionTitle}>Payment Method</Text>
                
                <View style={styles.paymentOptions}>
                  <TouchableOpacity 
                    style={[
                      styles.paymentOption,
                      orderDetails.paymentMethod === 'cod' && styles.paymentOptionActive
                    ]}
                    onPress={() => setOrderDetails(prev => ({...prev, paymentMethod: 'cod'}))}
                  >
                    <Text style={styles.paymentOptionIcon}>💵</Text>
                    <Text style={[
                      styles.paymentOptionText,
                      orderDetails.paymentMethod === 'cod' && styles.paymentOptionActiveText
                    ]}>Cash on Delivery</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[
                      styles.paymentOption,
                      orderDetails.paymentMethod === 'online' && styles.paymentOptionActive
                    ]}
                    onPress={() => setOrderDetails(prev => ({...prev, paymentMethod: 'online'}))}
                  >
                    <Text style={styles.paymentOptionIcon}>💳</Text>
                    <Text style={[
                      styles.paymentOptionText,
                      orderDetails.paymentMethod === 'online' && styles.paymentOptionActiveText
                    ]}>Online Payment</Text>
                  </TouchableOpacity>
                </View>
                
                {orderDetails.paymentMethod === 'online' && (
                  <View style={styles.qrSection}>
                    <View style={styles.qrCode}>
                      <Text style={styles.upiId}>7470540178@ybl</Text>
                    </View>
                    <Text style={styles.qrInstructions}>
                      Scan this UPI ID to make payment
                    </Text>
                  </View>
                )}
                
                <View style={styles.finalSummary}>
                  <Text style={styles.finalTotal}>
                    Total Amount: ₹{orderDetails.totalPrice + (selectedRestaurant ? parseInt(selectedRestaurant.deliveryFee.replace('₹', '')) : 0)}
                  </Text>
                </View>
                
                <View style={styles.buttonRow}>
                  <TouchableOpacity 
                    style={styles.backButton}
                    onPress={() => setOrderStep(2)}
                  >
                    <Text style={styles.backButtonText}>Back</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.placeOrderButton}
                    onPress={handlePlaceOrder}
                  >
                    <Text style={styles.placeOrderButtonText}>Place Order</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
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
    backgroundColor: '#e23744',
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
  cartButton: {
    padding: 8,
    position: 'relative',
  },
  cartIcon: {
    fontSize: 20,
  },
  cartBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#e23744',
    fontSize: 10,
    fontWeight: 'bold',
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
  filterButton: {
    padding: 8,
  },
  filterIcon: {
    fontSize: 18,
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
    backgroundColor: '#e23744',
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
  bannerSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff3e0',
  },
  banner: {
    backgroundColor: '#ff6b35',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.9,
    marginBottom: 8,
  },
  bannerCode: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  restaurantsSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#ffffff',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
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
  restaurantsListContainer: {
    paddingRight: 20,
  },
  restaurantCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginRight: 15,
    width: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    padding: 12,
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
  promoBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#e23744',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  promoText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  restaurantName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  restaurantMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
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
  deliveryInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  deliveryFee: {
    fontSize: 12,
    color: '#27ae60',
    fontWeight: '600',
  },
  distance: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  addToCartButton: {
    backgroundColor: '#e23744',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  addToCartText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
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
    maxHeight: '70%',
    width: '90%',
    maxWidth: 400,
    position: 'absolute',
    top: '15%',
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
  orderModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  orderModal: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    maxHeight: '85%',
    width: '95%',
    maxWidth: 500,
    position: 'absolute',
    top: '8%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  orderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  orderSteps: {
    flexDirection: 'row',
    gap: 8,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e0e0e0',
  },
  stepDotActive: {
    backgroundColor: '#e23744',
  },
  orderContent: {
    flex: 1,
    padding: 15,
  },
  restaurantInfo: {
    marginBottom: 20,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  restaurantMeta: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  orderItems: {
    marginBottom: 20,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 2,
  },
  itemPrice: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  itemQuantity: {
    alignItems: 'flex-end',
  },
  quantityText: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 2,
  },
  itemTotal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  orderSummary: {
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  summaryValue: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '600',
  },
  summaryRowTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  summaryLabelTotal: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  summaryValueTotal: {
    fontSize: 16,
    color: '#e23744',
    fontWeight: 'bold',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#2c3e50',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  deliveryTypeSection: {
    marginBottom: 20,
  },
  deliveryOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  deliveryOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    backgroundColor: '#ffffff',
  },
  deliveryOptionActive: {
    backgroundColor: '#e23744',
    borderColor: '#e23744',
  },
  deliveryOptionText: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '600',
  },
  deliveryOptionActiveText: {
    color: '#ffffff',
  },
  paymentOptions: {
    marginBottom: 20,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#ffffff',
  },
  paymentOptionActive: {
    backgroundColor: '#e23744',
    borderColor: '#e23744',
  },
  paymentOptionIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  paymentOptionText: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '600',
  },
  paymentOptionActiveText: {
    color: '#ffffff',
  },
  qrSection: {
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 5,
  },
  qrTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  qrCode: {
    width: 200,
    height: 200,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  textQrContainer: {
    width: 200,
    height: 200,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e23744',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  upiId: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e23744',
  },
  upiTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
    textAlign: 'center',
  },
  qrCornerTop: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 30,
    height: 30,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: '#000000',
  },
  qrCornerBottom: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    width: 30,
    height: 30,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderColor: '#000000',
  },
  qrCenter: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrTextLarge: {
    fontSize: 48,
    color: '#000000',
  },
  busIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  busText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e23744',
    marginBottom: 4,
  },
  busNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  qrImage: {
    width: 180,
    height: 180,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  qrCornerTop: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 30,
    height: 30,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: '#000000',
  },
  placeOrderButton: {
    flex: 1,
    backgroundColor: '#27ae60',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  qrCenter: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 120,
    height: 120,
  },
  qrDot: {
    width: 8,
    height: 8,
    margin: 2,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#000000',
  },
  upiId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 2,
  },
  qrPlaceholder: {
    fontSize: 48,
  },
  qrDotFilled: {
    backgroundColor: '#000000',
  },
  qrInstructions: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 8,
  },
  finalTotal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e23744',
    textAlign: 'center',
  },
  phoneNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginTop: 8,
  },
  finalSummary: {
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  backButton: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  nextButton: {
    flex: 1,
    backgroundColor: '#e23744',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  placeOrderButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});

export default FoodPage;
