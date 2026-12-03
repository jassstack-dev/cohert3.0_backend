import mongoose from "mongoose";
import cartModel from "../model/cart.model.js";
import addressModel from "../model/address.model.js";
import productModel from "../model/products.model.js";
import orderModel from "../model/order.model.js";

export const createOrderController = async (req, res) => {
  const userId = req.user._id;
  const { paymentMethod } = req.body;
  const cart = await cartModel.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
      },
    },

    // product items saperate
    {
      $unwind: "$items",
    },

    // product details

    {
      $lookup: {
        from: "products",
        localField: "items.productId",
        foreignField: "_id",
        as: "productDetails",
      },
    },

    // product details ko object mai rakhna

    {
      $unwind: "$productDetails",
    },
  ]);

  if (!cart.length) {
    return res.status(400).json({
      success: false,
      message: "cart is empty",
    });
  }

  let totalAmount = 0;

  for (const item of cart) {
    const selectedVariant = item.productDetails.variants.find((variant) => {
      return variant.size === item.items.size;
    });

    if (!selectedVariant) {
      return res.status(400).json({
        success: false,
        message: `Size ${item.items.size} is not available`,
      });
    }

    if (selectedVariant.stock < item.items.quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient stock for ${item.productDetails.title}`,
      });
    }

    const productTotal = item.productDetails.price.amount * item.items.quantity;
    totalAmount += productTotal;

    // for checking
    console.log(selectedVariant);
    console.log(item.items.quantity);
    console.log(item.items.size);
    console.log(totalAmount);

    // decrease product from the product

    const product = await productModel.findById(item.items.productId);

    const productVariant = product.variants.find((variant) => {
      return variant.size === item.items.size;
    });

    productVariant.stock -= item.items.quantity;

    await product.save();
  }

  const address = await addressModel.findOne({
    user: userId,
  });

  await cartModel.findOneAndUpdate(
    { user: userId },
    {
      $set: {
        items: [],
      },
    },
    { returnDocument: "after" },
  );

  const orderItems = cart.map((item) => ({
    productId: item.items.productId,
    title: item.productDetails.title,
    price: item.productDetails.price,
    size: item.items.size,
    quantity: item.items.quantity,
  }));

  
  if(!paymentMethod){
    return res.status(400).json({
        success:false,
        message: 'select payment method'
    })
  }

  const order = await orderModel.create({
    user: req.user._id,
    items: orderItems,
    totalAmount,
    paymentMethod,
    status: paymentMethod === "COD" ? "confirmed" : "pending",
    defaultAddress: address._id,
  });

  return res.status(200).json({
    message: "order placed successfully",
    order,
  });
};
