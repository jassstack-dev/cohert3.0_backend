import mongoose from "mongoose";
import cartModel from "../model/cart.model.js";
import addressModel from "../model/address.model.js";

export const getCheckoutData = async (userId) => {
  const cart = await cartModel.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
      },
    },
    {
      $unwind: "$items",
    },
    {
      $lookup: {
        from: "products",
        localField: "items.productId",
        foreignField: "_id",
        as: "productDetails",
      },
    },
    {
      $unwind: "$productDetails",
    },
  ]);

  if (!cart.length) {
    throw new Error("Cart is empty");
  }

  let totalAmount = 0;
  console.log(totalAmount)

  for (const item of cart) {
    const selectedVariant = item.productDetails.variants.find(
      (variant) => variant.size === item.items.size
    );

    if (!selectedVariant) {
      throw new Error(`Size ${item.items.size} is not available`);
    }

    if (selectedVariant.stock < item.items.quantity) {
      throw new Error(
        `Insufficient stock for ${item.productDetails.title}`
      );
    }

    totalAmount +=
      item.productDetails.price.amount * item.items.quantity;

  }

  const address = await addressModel.findOne({ user: userId });

  if (!address) {
    throw new Error("Address not found");
  }

  const orderItems = cart.map((item) => ({
    productId: item.items.productId,
    title: item.productDetails.title,
    price: item.productDetails.price,
    size: item.items.size,
    quantity: item.items.quantity,
  }));

  console.log("Cart:", cart);
  console.log("Total Amount:", totalAmount);


  return {
    cart,
    address,
    orderItems,
    totalAmount,
  };
};