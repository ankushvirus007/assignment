require "test_helper"

class TransactionTest < ActiveSupport::TestCase
  test "is invalid without required fields" do
    transaction = Transaction.new

    assert_not transaction.valid?
    assert_includes transaction.errors[:description], "can't be blank"
    assert_includes transaction.errors[:amount], "can't be blank"
    assert_includes transaction.errors[:category], "can't be blank"
    assert_includes transaction.errors[:status], "can't be blank"
  end

  test "requires positive amount" do
    transaction = Transaction.new(
      description: "Coffee",
      amount: 0,
      category: "food",
      status: "completed"
    )

    assert_not transaction.valid?
    assert_includes transaction.errors[:amount], "must be greater than 0"
  end
end
