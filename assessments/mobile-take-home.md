# React Native Take-Home Assessment: Product Reviews

## Overview

This assessment is designed to evaluate your React Native development skills, API integration capabilities, and full-stack problem-solving approach. You'll be implementing a **Product Reviews** feature that allows users to view and submit reviews for products.

**Estimated Time:** 2-3 hours

---

## Feature Description

### Requirements

Implement a product reviews system that allows authenticated users to:

1. **View Reviews**
   - Display all reviews for a product on the Product Detail screen
   - Show reviewer information (email or anonymized identifier)
   - Display star rating (1-5 stars)
   - Show review text/comment
   - Display review date
   - Show average rating for the product

2. **Submit Reviews**
   - Allow authenticated users to submit reviews
   - Include a star rating selector (1-5 stars)
   - Include a text input for review comment (required, min 10 characters)
   - Validate input before submission
   - Show success/error feedback
   - Refresh reviews list after successful submission

3. **Backend Implementation**
   - Create a `reviews` table/model in Rails
   - Add API endpoints for creating and fetching reviews
   - Include proper validation and error handling
   - Add average rating calculation to products

### Technical Constraints

- Must work with existing authentication system
- Should integrate seamlessly with current navigation
- Must handle loading and error states appropriately
- Should follow existing code patterns and conventions
- Must convert price strings to numbers (as per existing pattern)

---

## Mockup / UI Design

### Product Detail Screen (Updated)

```
┌─────────────────────────────────────┐
│  [Back]  Product Details            │
├─────────────────────────────────────┤
│                                     │
│  [Product Image]                    │
│                                     │
│  Product Name                       │
│  $XX.XX                             │
│  ⭐⭐⭐⭐⭐ (4.2) - 15 reviews    │
│                                     │
│  Description text...                │
│                                     │
│  In Stock: XX available             │
│                                     │
│  Quantity: [-] 1 [+]                │
│                                     │
│  [Add to Cart Button]               │
│                                     │
├─────────────────────────────────────┤
│  Reviews (15)                       │
├─────────────────────────────────────┤
│  ⭐⭐⭐⭐⭐ 4.2 out of 5          │
│  15 reviews                         │
│                                     │
│  [Write a Review Button]            │
│                                     │
├─────────────────────────────────────┤
│  Review 1                           │
│  ⭐⭐⭐⭐⭐ John D.              │
│  "Great product! Highly recommend" │
│  2 days ago                          │
│                                     │
│  Review 2                           │
│  ⭐⭐⭐⭐☆ Jane S.              │
│  "Good quality, fast shipping"      │
│  1 week ago                         │
│                                     │
│  [Load More Reviews]                │
└─────────────────────────────────────┘
```

### Write Review Modal/Screen

```
┌─────────────────────────────────────┐
│  Write a Review          [X]        │
├─────────────────────────────────────┤
│                                     │
│  Rate this product                  │
│  ⭐☆☆☆☆ (tap to rate)            │
│                                     │
│  Your Review                         │
│  ┌─────────────────────────────┐   │
│  │                             │   │
│  │  Write your review here...  │   │
│  │  (minimum 10 characters)     │   │
│  │                             │   │
│  └─────────────────────────────┘   │
│                                     │
│  [Cancel]  [Submit Review]          │
│                                     │
└─────────────────────────────────────┘
```

### Key UI Elements

- **Star Rating Display**: Show filled/empty stars based on rating
- **Star Rating Input**: Interactive stars that user can tap to select rating
- **Review List**: Scrollable list of reviews with user info, rating, comment, and date
- **Average Rating**: Prominently displayed at top of reviews section
- **Empty State**: Show message when no reviews exist
- **Loading States**: Show loading indicators during API calls
- **Error States**: Display user-friendly error messages

---

## Expected Outputs

### 1. Frontend (React Native)

**Features to Implement:**
- Star rating display component (read-only)
- Star rating input component (interactive)
- Review list with proper formatting
- Review submission form with validation
- Integration with Product Detail screen
- Loading and error states
- Optimistic UI updates (optional but appreciated)

### 2. Backend (Rails)

**New/Modified Files (if you have difficulties in this, create mocks in the mobile app so you don't spend too much time):**
- `db/migrate/XXXXXX_create_reviews.rb` - Migration for reviews table
- `app/models/review.rb` - Review model
- `app/controllers/api/reviews_controller.rb` - Reviews API controller
- `app/models/product.rb` - Add association and average_rating method
- `config/routes.rb` - Add review routes
- `db/seeds.rb` - Optionally add sample reviews

**Database Schema (suggested, can be implemented in your way):**
```ruby
create_table :reviews do |t|
  t.references :user, null: false, foreign_key: true
  t.references :product, null: false, foreign_key: true
  t.integer :rating, null: false
  t.text :comment, null: false
  t.timestamps
end

add_index :reviews, [:user_id, :product_id], unique: true
```

**API Endpoints (suggested, use your own implementation if you disagree):**
- `GET /api/products/:product_id/reviews` - Get all reviews for a product
- `POST /api/products/:product_id/reviews` - Create a new review
- Response should include: id, user email (or user_id), rating, comment, created_at

**Validations:**
- Rating must be between 1 and 5
- Comment must be present and minimum 10 characters
- User can only submit one review per product (enforce uniqueness)

### 3. Integration Points

- Reviews should appear on Product Detail screen below product information
- Reviews should be fetched when Product Detail screen loads
- Review form should be accessible from Product Detail screen
- After submitting a review, the reviews list should refresh
- Average rating should update after new review is submitted

---

## Submission Guidelines

1. **Code Submission**
   - Clone this repo into your local dev (can be github or gitlab)
   - Ensure all code is committed
   - put your code in a different branch
   - Include a brief summary of your implementation approach
   - Either upload this into a private repo (github or gitlab) and add `sniffspot-stan` to a merge request; or provide git diff `git diff > patch_file.diff` via email
  
2. **Time Tracking**
   - Please note how long you spent on each major component
   - This helps us understand your development pace
   - Please don't spend over 3 hours on the project - we want to be respectful of your time, and understand it might take longer to finish everything

## Questions?

If you have any questions about the requirements or need clarification, please reach out. We're here to help!

Good luck! 🚀

