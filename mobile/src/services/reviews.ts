import api from './api';
import { Review } from '../types';

export const getProductReviews = async (productId: number): Promise<Review[]> => {
  const response = await api.get(`/products/${productId}/reviews`);
  return response.data;
};

export const createReview = async (
  productId: number,
  rating: number,
  comment: string
): Promise<Review> => {
  const response = await api.post(`/products/${productId}/reviews`, {
    review: { rating, comment },
  });
  return response.data;
};

