import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface StarRatingProps {
  rating: number;
  size?: number;
  showRating?: boolean;
  showEmpty?: boolean;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  size = 20,
  showRating = false,
  showEmpty = true,
}) => {
  const fullStars = Math.round(rating);
  const emptyStars = showEmpty ? 5 - fullStars : 0;

  return (
    <View style={styles.container}>
      <View style={styles.starsContainer}>
        {[...Array(fullStars)].map((_, i) => (
          <Text key={`full-${i}`} style={[styles.star, { fontSize: size }]}>
            ⭐
          </Text>
        ))}
        {[...Array(emptyStars)].map((_, i) => (
          <Text key={`empty-${i}`} style={[styles.star, styles.emptyStar, { fontSize: size }]}>
            ☆
          </Text>
        ))}
      </View>
      {showRating && (
        <Text style={styles.ratingText}>
          {rating.toFixed(1)} {rating === 1 ? 'star' : 'stars'}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    marginRight: 2,
  },
  emptyStar: {
    opacity: 0.3,
  },
  ratingText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666',
  },
});

