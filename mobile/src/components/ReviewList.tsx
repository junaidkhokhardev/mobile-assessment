import React from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { Review } from '../types';
import { ReviewItem } from './ReviewItem';
import { StarRating } from './StarRating';
import { Button } from './Button';

interface ReviewListProps {
  reviews: Review[];
  averageRating: number;
  reviewsCount: number;
  loading?: boolean;
  onWriteReview?: () => void;
  showWriteButton?: boolean;
}

export const ReviewList: React.FC<ReviewListProps> = ({
  reviews,
  averageRating,
  reviewsCount,
  loading = false,
  onWriteReview,
  showWriteButton = false,
}) => {
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Reviews ({reviewsCount})</Text>
      </View>

      {reviewsCount === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No reviews yet</Text>
          <Text style={styles.emptySubtext}>Be the first to review this product!</Text>
        </View>
      ) : (
        <>
          <View style={styles.ratingSummary}>
            <View style={styles.ratingDisplay}>
              <StarRating rating={averageRating} size={24} showEmpty={true} />
            </View>
            <Text style={styles.averageRatingText}>
              {averageRating.toFixed(1)} out of 5
            </Text>
            <Text style={styles.reviewsCountText}>
              {reviewsCount} {reviewsCount === 1 ? 'review' : 'reviews'}
            </Text>
          </View>

          {showWriteButton && onWriteReview && (
            <View style={styles.writeButtonContainer}>
              <Button
                title="Write a Review"
                onPress={onWriteReview}
                variant="secondary"
              />
            </View>
          )}

          <FlatList
            data={reviews}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => <ReviewItem review={item} />}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  ratingSummary: {
    backgroundColor: '#f8f8f8',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    alignItems: 'center',
  },
  ratingDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  averageRatingText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  reviewsCountText: {
    fontSize: 14,
    color: '#666',
  },
  writeButtonContainer: {
    marginBottom: 16,
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
  separator: {
    height: 1,
    backgroundColor: '#f0f0f0',
  },
  loadingContainer: {
    padding: 32,
    alignItems: 'center',
  },
});

