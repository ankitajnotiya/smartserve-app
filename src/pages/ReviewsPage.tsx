import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
  Platform,
} from 'react-native';

interface Review {
  id: number;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  service: string;
}

const ReviewsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 1,
      userName: 'Sarah Johnson',
      rating: 5,
      date: '2024-01-15',
      comment: 'Excellent service! Very professional and efficient. The team was punctual and did an amazing job.',
      service: 'Restaurant Management'
    },
    {
      id: 2,
      userName: 'Mike Chen',
      rating: 4,
      date: '2024-01-10',
      comment: 'Great experience overall. The system is easy to use and has helped streamline our operations.',
      service: 'Inventory Control'
    },
    {
      id: 3,
      userName: 'Emily Davis',
      rating: 5,
      date: '2024-01-05',
      comment: 'Outstanding support team! They helped us set up everything and were available 24/7 for questions.',
      service: 'Customer Support'
    },
    {
      id: 4,
      userName: 'Robert Wilson',
      rating: 4,
      date: '2023-12-28',
      comment: 'Very satisfied with the service. The analytics features have been particularly helpful for our business.',
      service: 'Analytics & Reports'
    },
    {
      id: 5,
      userName: 'Lisa Anderson',
      rating: 5,
      date: '2023-12-20',
      comment: 'Perfect solution for our restaurant. Has saved us countless hours and improved efficiency.',
      service: 'Order Management'
    },
  ]);

  const [newReview, setNewReview] = useState({
    rating: 5,
    comment: '',
  });

  const [helpfulClicks, setHelpfulClicks] = useState<Record<number, number>>({});
  const [replies, setReplies] = useState<Record<number, string[]>>({});

  const handleHomePress = () => {
    onBack(); // This will go back to home
  };

  const handleHelpful = (reviewId: number) => {
    setHelpfulClicks(prev => ({
      ...prev,
      [reviewId]: (prev[reviewId] || 0) + 1
    }));
  };

  const handleReply = (reviewId: number) => {
    // You can implement reply functionality here
    console.log('Reply to review:', reviewId);
    // For now, just add a placeholder reply
    setReplies(prev => ({
      ...prev,
      [reviewId]: [...(prev[reviewId] || []), 'Thank you for your feedback!']
    }));
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={[styles.star, i <= rating ? styles.filledStar : styles.emptyStar]}>
          ★
        </Text>
      );
    }
    return stars;
  };

  const renderReviewItem = ({ item }: { item: Review }) => (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <View style={styles.userInfo}>
          <Image 
            source={{ uri: `https://via.placeholder.com/40x40/947550/ffffff?text=${item.userName.charAt(0)}` }}
            style={styles.userAvatar}
          />
          <View style={styles.userDetails}>
            <Text style={styles.userName}>{item.userName}</Text>
            <Text style={styles.reviewDate}>{item.date}</Text>
          </View>
        </View>
        <View style={styles.ratingContainer}>
          {renderStars(item.rating)}
        </View>
      </View>
      
      <View style={styles.serviceTag}>
        <Text style={styles.serviceText}>{item.service}</Text>
      </View>
      
      <Text style={styles.reviewComment}>{item.comment}</Text>
      
      <View style={styles.reviewActions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleHelpful(item.id)}
        >
          <Text style={styles.actionText}>
            👍 Helpful ({helpfulClicks[item.id] || 0})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleReply(item.id)}
        >
          <Text style={styles.actionText}>💬 Reply</Text>
        </TouchableOpacity>
      </View>
      
      {/* Show replies if any */}
      {replies[item.id] && replies[item.id].length > 0 && (
        <View style={styles.repliesSection}>
          {replies[item.id].map((reply, index) => (
            <View key={index} style={styles.replyItem}>
              <Text style={styles.replyText}>{reply}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Reviews</Text>
          <TouchableOpacity style={styles.homeButton} onPress={handleHomePress}>
            <Text style={styles.homeButtonText}>🏠</Text>
          </TouchableOpacity>
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>
            <Text style={styles.titlePart1}>Customer</Text>
            <Text style={styles.titlePart2}> Reviews</Text>
          </Text>
          <Text style={styles.heroSubtitle}>
            See what our customers are saying about us
          </Text>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{averageRating.toFixed(1)}</Text>
              <Text style={styles.statLabel}>Average Rating</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{reviews.length}</Text>
              <Text style={styles.statLabel}>Total Reviews</Text>
            </View>
          </View>
        </View>

        {/* Add Review Section */}
        <View style={styles.addReviewSection}>
          <Text style={styles.sectionTitle}>Leave a Review</Text>
          
          <View style={styles.ratingInput}>
            <Text style={styles.label}>Your Rating</Text>
            <View style={styles.starsInput}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity
                  key={star}
                  onPress={() => setNewReview(prev => ({ ...prev, rating: star }))}
                >
                  <Text style={[styles.starInput, star <= newReview.rating ? styles.selectedStar : styles.unselectedStar]}>
                    ★
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Your Review</Text>
            <TextInput
              style={[styles.input, styles.reviewInput]}
              value={newReview.comment}
              onChangeText={(value) => setNewReview(prev => ({ ...prev, comment: value }))}
              placeholder="Share your experience with us..."
              multiline
              numberOfLines={4}
            />
          </View>

          <TouchableOpacity style={styles.submitButton}>
            <Text style={styles.submitButtonText}>Submit Review</Text>
          </TouchableOpacity>
        </View>

        {/* Reviews List */}
        <View style={styles.reviewsSection}>
          <Text style={styles.sectionTitle}>All Reviews</Text>
          <FlatList
            data={reviews}
            renderItem={renderReviewItem}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
          />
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
  homeButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 15,
  },
  homeButtonText: {
    fontSize: 16,
    color: '#947550',
    fontWeight: '600',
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
    color: '#ffffff',
    textAlign: 'center',
    opacity: 0.9,
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    maxWidth: 300,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 4,
  },
  star: {
    fontSize: 16,
    marginRight: 2,
  },
  filledStar: {
    color: '#FFD700',
  },
  emptyStar: {
    color: '#ffffff',
    opacity: 0.5,
  },
  statLabel: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
  },
  addReviewSection: {
    padding: 40,
    backgroundColor: '#ffffff',
    marginTop: 20,
  },
  reviewsSection: {
    padding: 40,
    backgroundColor: '#ffffff',
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: Platform.OS === 'web' ? 24 : 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
  },
  ratingInput: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  starsInput: {
    flexDirection: 'row',
    gap: 10,
  },
  starInput: {
    fontSize: 32,
  },
  selectedStar: {
    color: '#FFD700',
  },
  unselectedStar: {
    color: '#e0e0e0',
  },
  inputGroup: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
    color: '#2c3e50',
  },
  reviewInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#947550',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  reviewCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 2,
  },
  reviewDate: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  ratingContainer: {
    flexDirection: 'row',
  },
  serviceTag: {
    backgroundColor: '#f8f9fa',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 12,
  },
  serviceText: {
    fontSize: 12,
    color: '#947550',
    fontWeight: '500',
  },
  reviewComment: {
    fontSize: 14,
    color: '#2c3e50',
    lineHeight: 20,
    marginBottom: 16,
  },
  reviewActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  actionButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
  },
  actionText: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  repliesSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  replyItem: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  replyText: {
    fontSize: 14,
    color: '#2c3e50',
    fontStyle: 'italic',
  },
});

export default ReviewsPage;
