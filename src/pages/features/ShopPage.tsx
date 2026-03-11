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

interface ShopPageProps {
  onBack: () => void;
}

interface Product {
  id: number;
  name: string;
  category: string;
  originalPrice: number;
  discountPrice: number;
  discount: number;
  rating: number;
  reviews: number;
  image: string;
  badge: string;
  inStock: boolean;
}

const ShopPage: React.FC<ShopPageProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch products on component mount and search
  useEffect(() => {
    fetchProducts();
  }, [searchQuery, selectedCategory]); // Trigger on search and filter change

  const fetchProducts = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      const allMockProducts = getMockProducts();
      
      // Filter products based on search query and category
      let filteredProducts = allMockProducts;
      
      // Apply search filter
      if (searchQuery) {
        filteredProducts = filteredProducts.filter(product => 
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      
      // Apply category filter
      if (selectedCategory !== 'all') {
        filteredProducts = filteredProducts.filter(product => {
          switch (selectedCategory) {
            case 'electronics':
              return product.category === 'Electronics';
            case 'fashion':
              return product.category === 'Fashion';
            case 'home':
              return product.category === 'Home';
            case 'sports':
              return product.category === 'Sports';
            case 'books':
              return product.category === 'Books';
            default:
              return true;
          }
        });
      }
      
      setProductsList(filteredProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
      setProductsList(getMockProducts());
    } finally {
      setLoading(false);
    }
  };

  const getMockProducts = (): Product[] => {
    return [
      {
        id: 1,
        name: 'Smartphone Pro Max',
        category: 'Electronics',
        originalPrice: 59999,
        discountPrice: 41999,
        discount: 30,
        rating: 4.8,
        reviews: 2341,
        image: '📱',
        badge: 'Best Seller',
        inStock: true,
      },
      {
        id: 2,
        name: 'Premium Cotton T-Shirt',
        category: 'Fashion',
        originalPrice: 999,
        discountPrice: 499,
        discount: 50,
        rating: 4.6,
        reviews: 892,
        image: '👕',
        badge: 'Hot Deal',
        inStock: true,
      },
      {
        id: 3,
        name: 'Wireless Headphones',
        category: 'Electronics',
        originalPrice: 3999,
        discountPrice: 2399,
        discount: 40,
        rating: 4.7,
        reviews: 1567,
        image: '🎧',
        badge: 'Limited Time',
        inStock: true,
      },
      {
        id: 4,
        name: 'Laptop Pro 15"',
        category: 'Electronics',
        originalPrice: 89999,
        discountPrice: 62999,
        discount: 30,
        rating: 4.9,
        reviews: 3421,
        image: '💻',
        badge: 'Best Seller',
        inStock: true,
      },
      {
        id: 5,
        name: 'Running Shoes Ultra',
        category: 'Sports',
        originalPrice: 4999,
        discountPrice: 2999,
        discount: 40,
        rating: 4.5,
        reviews: 1234,
        image: '👟',
        badge: 'Sale',
        inStock: false,
      },
      {
        id: 6,
        name: 'Coffee Maker Deluxe',
        category: 'Home',
        originalPrice: 2499,
        discountPrice: 1499,
        discount: 40,
        rating: 4.6,
        reviews: 876,
        image: '☕',
        badge: 'Popular',
        inStock: true,
      },
    ];
  };

  const handleAddToCart = (product: Product) => {
    setCartItems([...cartItems, product]);
    Alert.alert(
      '✅ Added to Cart!',
      `${product.name} has been added to your cart`,
      [{ text: 'OK' }]
    );
  };

  const handleRemoveFromCart = (index: number) => {
    const newCartItems = cartItems.filter((_, i) => i !== index);
    setCartItems(newCartItems);
  };

  const handleViewCart = () => {
    setShowCart(true);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.discountPrice, 0);
  };

  const categories = [
    { id: 'all', name: 'All', icon: '🛍️' },
    { id: 'electronics', name: 'Electronics', icon: '📱' },
    { id: 'fashion', name: 'Fashion', icon: '👕' },
    { id: 'home', name: 'Home', icon: '🏠' },
    { id: 'sports', name: 'Sports', icon: '⚽' },
    { id: 'books', name: 'Books', icon: '📚' },
  ];

  const flashDeals = [
    {
      id: 1,
      name: 'Smartphone',
      price: 29999,
      originalPrice: 49999,
      image: '📱',
      timeLeft: '2h 15m',
    },
    {
      id: 2,
      name: 'Headphones',
      price: 1999,
      originalPrice: 3999,
      image: '🎧',
      timeLeft: '5h 30m',
    },
    {
      id: 3,
      name: 'Watch',
      price: 9999,
      originalPrice: 19999,
      image: '⌚',
      timeLeft: '1h 45m',
    },
  ];

  const renderProductItem = ({ item }: { item: Product }) => (
    <TouchableOpacity style={styles.productCard}>
      <View style={styles.productImage}>
        <Text style={styles.productImagePlaceholder}>{item.image}</Text>
        {item.badge && (
          <View style={styles.productBadge}>
            <Text style={styles.productBadgeText}>{item.badge}</Text>
          </View>
        )}
        {!item.inStock && (
          <View style={styles.outOfStockOverlay}>
            <Text style={styles.outOfStockText}>Out of Stock</Text>
          </View>
        )}
      </View>
      
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.productCategory}>{item.category}</Text>
        
        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>⭐ {item.rating}</Text>
          <Text style={styles.reviews}>({item.reviews})</Text>
        </View>
        
        <View style={styles.pricing}>
          <Text style={styles.discountPrice}>₹{item.discountPrice}</Text>
          <Text style={styles.originalPrice}>₹{item.originalPrice}</Text>
          <Text style={styles.discount}>{item.discount}% OFF</Text>
        </View>
      </View>
      
      <TouchableOpacity 
        style={[styles.addToCartButton, !item.inStock && styles.disabledButton]}
        disabled={!item.inStock}
        onPress={() => handleAddToCart(item)}
      >
        <Text style={[
          styles.addToCartText,
          !item.inStock && styles.disabledButtonText
        ]}>
          {item.inStock ? 'Add to Cart' : 'Out of Stock'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#ff9500" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Shop</Text>
          <Text style={styles.headerSubtitle}>{cartItems} items in cart</Text>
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
            placeholder="Search for products..."
            placeholderTextColor="#7f8c8d"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.searchButton}>
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Flash Deals Banner */}
      <View style={styles.flashDealsSection}>
        <View style={styles.flashDealsHeader}>
          <Text style={styles.flashDealsTitle}>⚡ Flash Deals</Text>
          <Text style={styles.flashDealsTimer}>Ends in: 2h 15m</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {flashDeals.map((deal) => (
            <TouchableOpacity key={deal.id} style={styles.flashDealCard}>
              <View style={styles.flashDealImage}>
                <Text style={styles.flashDealImagePlaceholder}>{deal.image}</Text>
                <View style={styles.flashDealTimer}>
                  <Text style={styles.flashDealTimerText}>{deal.timeLeft}</Text>
                </View>
              </View>
              <Text style={styles.flashDealName}>{deal.name}</Text>
              <View style={styles.flashDealPricing}>
                <Text style={styles.flashDealPrice}>₹{deal.price}</Text>
                <Text style={styles.flashDealOriginalPrice}>₹{deal.originalPrice}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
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

      {/* Products Grid */}
      <View style={styles.productsSection}>
        <Text style={styles.sectionTitle}>Featured Products</Text>
        
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#ff9500" />
            <Text style={styles.loadingText}>Loading products...</Text>
          </View>
        ) : (
          <FlatList
            data={productsList}
            renderItem={renderProductItem}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.productsListContainer}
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
                <Text style={styles.filterOptionText}>Price: Low to High</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.filterOption}>
                <Text style={styles.filterOptionText}>Price: High to Low</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.filterOption}>
                <Text style={styles.filterOptionText}>Rating</Text>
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
    backgroundColor: '#ff9500',
  },
  backButton: {
    padding: 8,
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
    backgroundColor: '#ff9500',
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
  flashDealsSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff3e0',
  },
  flashDealsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  flashDealsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff9500',
  },
  flashDealsTimer: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  flashDealCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginRight: 15,
    width: 140,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    padding: 10,
  },
  flashDealImage: {
    height: 80,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  flashDealImagePlaceholder: {
    fontSize: 24,
  },
  flashDealTimer: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: '#ff9500',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
  flashDealTimerText: {
    color: '#ffffff',
    fontSize: 8,
    fontWeight: 'bold',
  },
  flashDealName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  flashDealPricing: {
    alignItems: 'center',
  },
  flashDealPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ff9500',
  },
  flashDealOriginalPrice: {
    fontSize: 10,
    color: '#7f8c8d',
    textDecorationLine: 'line-through',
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
    backgroundColor: '#ff9500',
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
  productsSection: {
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
  productsListContainer: {
    paddingBottom: 20,
  },
  productCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    margin: 5,
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    padding: 12,
  },
  productImage: {
    height: 120,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  productImagePlaceholder: {
    fontSize: 32,
  },
  productBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#ff9500',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  productBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  outOfStockOverlay: {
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
  outOfStockText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  productInfo: {
    marginBottom: 8,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  rating: {
    fontSize: 12,
    color: '#f39c12',
    fontWeight: '600',
    marginRight: 4,
  },
  reviews: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  pricing: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  discountPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff9500',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 12,
    color: '#7f8c8d',
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  discount: {
    backgroundColor: '#27ae60',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    fontSize: 10,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  addToCartButton: {
    backgroundColor: '#ff9500',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#bdc3c7',
  },
  addToCartText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  disabledButtonText: {
    color: '#7f8c8d',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  filterModal: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    maxHeight: '50%',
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
  cartModal: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    maxHeight: '80%',
    position: 'absolute',
    top: '10%',
    alignSelf: 'center',
  },
  cartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  closeIcon: {
    fontSize: 20,
    color: '#7f8c8d',
  },
  cartContent: {
    flex: 1,
  },
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  cartItemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff6b35',
  },
  cartTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 12,
    borderTopWidth: 2,
    borderTopColor: '#f0f0f0',
  },
  cartTotalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  cartTotalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff6b35',
  },
  checkoutButton: {
    backgroundColor: '#ff6b35',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  checkoutButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  emptyCart: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  filterOption: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingHorizontal: 16,
  },
  filterOptionText: {
    fontSize: 14,
    color: '#2c3e50',
  },
});

export default ShopPage;
