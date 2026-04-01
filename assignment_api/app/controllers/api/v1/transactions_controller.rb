class Api::V1::TransactionsController < ApplicationController
  def index

    if params[:category].present? 
      transactions = Transaction.where(category: params[:category])
    else
      transactions = Transaction.all
    end

    if transactions.empty?
      render json: { error: "No transactions found for the specified category" }, status: :not_found
    else
      render json: transactions, status: :ok
    
    end

  end
end
