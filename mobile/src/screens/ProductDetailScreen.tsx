import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { Product, Review } from '../types';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ReviewList } from '../components/ReviewList';
import { WriteReviewModal } from '../components/WriteReviewModal';
import { StarRating } from '../components/StarRating';
import { getProductReviews, createReview } from '../services/reviews';

export const ProductDetailScreen: React.FC<{ route: any; navigation: any }> = ({
  route,
  navigation,
}) => {
  const { product: initialProduct } = route.params as { product: Product };
  const [product, setProduct] = useState(initialProduct);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    loadReviews();
  }, [product.id]);

  const loadReviews = async () => {
    try {
      setReviewsLoading(true);
      const fetchedReviews = await getProductReviews(product.id);
      setReviews(fetchedReviews);
    } catch (error: any) {
      console.error('Failed to load reviews:', error);
      // Don't show alert for reviews, just log the error
    } finally {
      setReviewsLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      Alert.alert('Login Required', 'Please login to add items to cart');
      navigation.navigate('Login');
      return;
    }

    try {
      setLoading(true);
      await addToCart(product.id, quantity);
      Alert.alert('Success', 'Item added to cart');
      navigation.navigate('Cart');
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.error || 'Failed to add item to cart');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (rating: number, comment: string) => {
    if (!isAuthenticated) {
      Alert.alert('Login Required', 'Please login to submit a review');
      navigation.navigate('Login');
      return;
    }

    try {
      await createReview(product.id, rating, comment);
      // Reload reviews after submission
      await loadReviews();
      // Update product with new average rating (optimistic update)
      // In a real app, you might want to refetch the product
      const newAverageRating =
        reviews.length === 0
          ? rating
          : (product.average_rating! * reviews.length + rating) / (reviews.length + 1);
      setProduct({
        ...product,
        average_rating: newAverageRating,
        reviews_count: (product.reviews_count || 0) + 1,
      });
      Alert.alert('Success', 'Your review has been submitted successfully!');
    } catch (error: any) {
      // Error is already handled in the modal
      throw error;
    }
  };

  const averageRating = product.average_rating || 0;
  const reviewsCount = product.reviews_count || 0;

  return (
    <>
      <ScrollView style={styles.container}>
        <Image
          source={{ uri: product.image_url || 'https://via.placeholder.com/400' }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.content}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>

          {reviewsCount > 0 && (
            <View style={styles.ratingContainer}>
              <StarRating rating={averageRating} size={20} />
              <Text style={styles.ratingText}>
                {averageRating.toFixed(1)} ({reviewsCount} {reviewsCount === 1 ? 'review' : 'reviews'})
              </Text>
            </View>
          )}

          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.stockInfo}>
            {product.stock_quantity > 0 ? (
              <Text style={styles.inStock}>
                In Stock: {product.stock_quantity} available
              </Text>
            ) : (
              <Text style={styles.outOfStock}>Out of Stock</Text>
            )}
          </View>

          <View style={styles.quantityContainer}>
            <Text style={styles.quantityLabel}>Quantity:</Text>
            <View style={styles.quantityControls}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Text style={styles.quantityButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.quantity}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Button
            title="Add to Cart"
            onPress={handleAddToCart}
            loading={loading}
            disabled={product.stock_quantity === 0}
          />

          <View style={styles.reviewsSection}>
            <ReviewList
              reviews={reviews}
              averageRating={averageRating}
              reviewsCount={reviewsCount}
              loading={reviewsLoading}
              onWriteReview={() => setShowReviewModal(true)}
              showWriteButton={isAuthenticated}
            />
          </View>
        </View>
      </ScrollView>

      <WriteReviewModal
        visible={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        onSubmit={handleSubmitReview}
        productName={product.name}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    color: '#333',
  },
  price: {
    fontSize: 28,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  ratingText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666',
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 16,
  },
  stockInfo: {
    marginBottom: 24,
  },
  inStock: {
    fontSize: 14,
    color: '#34C759',
    fontWeight: '600',
  },
  outOfStock: {
    fontSize: 14,
    color: '#FF3B30',
    fontWeight: '600',
  },
  quantityContainer: {
    marginBottom: 24,
  },
  quantityLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quantity: {
    fontSize: 20,
    fontWeight: '600',
    marginHorizontal: 16,
    minWidth: 40,
    textAlign: 'center',
  },
  quantityButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#007AFF',
  },
  reviewsSection: {
    marginTop: 32,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 16,
  },
});

