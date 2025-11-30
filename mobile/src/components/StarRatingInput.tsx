import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface StarRatingInputProps {
  rating: number;
  onRatingChange: (rating: number) => void;
  size?: number;
}

export const StarRatingInput: React.FC<StarRatingInputProps> = ({
  rating,
  onRatingChange,
  size = 32,
}) => {
  const handleStarPress = (selectedRating: number) => {
    onRatingChange(selectedRating);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Rate this product</Text>
      <View style={styles.starsRow}>
        <View style={styles.starsContainer}>
          {[1, 2, 3, 4, 5].map((starValue) => (
            <TouchableOpacity
              key={starValue}
              onPress={() => handleStarPress(starValue)}
              style={styles.starButton}
              activeOpacity={0.7}
            >
              <Text style={[styles.star, { fontSize: size }]}>
                {starValue <= rating ? '⭐' : '☆'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.tapHint}>(tap to rate)</Text>
      </View>
      {rating > 0 && (
        <Text style={styles.ratingText}>
          {rating} {rating === 1 ? 'star' : 'stars'} selected
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starButton: {
    padding: 4,
  },
  star: {
    marginHorizontal: 4,
  },
  tapHint: {
    marginLeft: 8,
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  ratingText: {
    marginTop: 8,
    fontSize: 14,
    color: '#666',
  },
});

