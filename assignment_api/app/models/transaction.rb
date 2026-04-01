class Transaction < ApplicationRecord
  scope :recent, -> { order(created_at: :desc) }
  scope :by_category, ->(category) { category.present? ? where(category: category) : all }

  validates :description, :amount, :category, :status, presence: true
  validates :amount, numericality: { greater_than: 0 }
end
