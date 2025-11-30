class Api::ProductsController < ApplicationController
  skip_before_action :authenticate_request

  def index
    products = Product.all
    render json: products.map { |p| format_product(p) }, status: :ok
  end

  def show
    product = Product.find(params[:id])
    render json: format_product(product), status: :ok
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Product not found' }, status: :not_found
  end

  private

  def format_product(product)
    {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price.to_f,
      image_url: product.image_url,
      stock_quantity: product.stock_quantity,
      average_rating: product.average_rating,
      reviews_count: product.reviews.count
    }
  end
end

