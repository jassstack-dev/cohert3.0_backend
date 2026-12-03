import cartModel from "../model/cart.model.js";
import productModel from "../model/products.model.js";
import orderModel from "../model/order.model.js";

import { getCheckoutData } from "../services/order.service.js";

export const createOrderController = async (req, res) => {
  try {
    const userId = req.user._id;
    const { paymentMethod } = req.body;

    // Only COD allowed in this controller
    if (paymentMethod !== "COD") {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method for this route",
      });
    }

    // Checkout data
    const { cart, address, orderItems, totalAmount } =
      await getCheckoutData(userId);

    // Create actual order
    const order = await orderModel.create({
      user: userId,
      items: orderItems,
      totalAmount,
      paymentMethod: "COD",
      paymentStatus: "pending",
      status: "confirmed",
      defaultAddress: address._id,
    });

    // Decrease stock
    for (const item of cart) {
      const product = await productModel.findById(item.items.productId);

      const productVariant = product.variants.find(
        (variant) => variant.size === item.items.size
      );

      productVariant.stock -= item.items.quantity;

      await product.save();
    }

    // Clear cart items, keep cart document
    await cartModel.findOneAndUpdate(
      { user: userId },
      { $set: { items: [] } }
    );

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });

  } catch (error) {
    return res.status(400).json({
      success:false,
      message: 'internal server error '
        });
  }
};