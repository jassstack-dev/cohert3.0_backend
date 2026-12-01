import mongoose from "mongoose"

const orderSchema = new mongoose.Schema(
    {
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  items: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
      },

      title: String,

      price: {
        amount: Number,
        currency: String
      },

      size: String,

      quantity: Number
    }
  ],

  totalAmount: Number,

  status: {
    type: String,
    enum: [
      "pending",
      "confirmed",
      "shipped",
      "delivered",
      "cancelled"
    ],
    default: "pending"
  },

  paymentStatus: {
    type: String,
    enum: ["pending", "paid", "failed", "refunded"],
    default: "pending"
  }
}
)

const orderModel = mongoose.model('orders', orderSchema)

export default orderModel

