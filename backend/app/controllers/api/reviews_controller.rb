class Api::ReviewsController < ApplicationController
  before_action :authenticate_request, only: [:create]
  skip_before_action :authenticate_request, only: [:index]

  def index
    product = Product.find(params[:product_id])
    reviews = product.reviews.includes(:user).order(created_at: :desc)
    render json: reviews.map { |review| format_review(review) }, status: :ok
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Product not found' }, status: :not_found
  end

  def create
    product = Product.find(params[:product_id])
    review = product.reviews.build(review_params)
    review.user = current_user

    if review.save
      render json: format_review(review), status: :created
    else
      render json: { errors: review.errors.full_messages }, status: :unprocessable_entity
    end
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Product not found' }, status: :not_found
  rescue ActiveRecord::RecordNotUnique
    render json: { errors: ['You have already reviewed this product'] }, status: :unprocessable_entity
  end

  private

  def review_params
    params.require(:review).permit(:rating, :comment)
  end

  def format_review(review)
    {
      id: review.id,
      user_id: review.user_id,
      user_email: review.user.email,
      rating: review.rating,
      comment: review.comment,
      created_at: review.created_at
    }
  end
end

