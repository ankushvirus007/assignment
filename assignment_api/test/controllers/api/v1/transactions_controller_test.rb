require "test_helper"

class Api::V1::TransactionsControllerTest < ActionDispatch::IntegrationTest
  setup do
    @transaction = transactions(:one)
  end

  test "should get index" do
    get api_v1_transactions_url, as: :json

    assert_response :success
    body = JSON.parse(response.body)
    assert_kind_of Hash, body
    assert body["data"].is_a?(Array)
    assert body["data"].any?
    assert body["meta"]["total"] == body["data"].size
  end

  test "should filter by category" do
    get api_v1_transactions_url(category: @transaction.category), as: :json

    assert_response :success
    body = JSON.parse(response.body)
    assert body["data"].all? { |item| item["category"] == @transaction.category }
    assert_equal @transaction.category, body["meta"]["filters"]["category"]
  end
end
