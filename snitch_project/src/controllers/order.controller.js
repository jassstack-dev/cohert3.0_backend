import mongoose from "mongoose";
import cartModel from "../model/cart.model.js";
import addressModel from "../model/address.model.js";

export const createOrderController = async (req, res) => {
  try {
    const userId = req.user._id;

    const cart = await cartModel.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(userId),
        },
      },
      {
        $unwind: {
          path: "$items",
        },
      },
      {
        $lookup: {
          from: "products",
          localField: "items.productId",
          foreignField: "_id",
          as: "product",
        },
      },
      {
        $unwind: {
          path: "$product",
        },
      },
      {
        $project: {
          _id: 1,
          product_title: "$product.title",
          price: "$product.price",
          quantity: "$items.quantity",
          size: "$items.size",
        },
      },
    ]);

    if (!cart.length) {
      return res.status(400).json({
        success: false,
        message: "cart not found",
      });
    }

    const defaultAddress = await addressModel.findOne({
        user:userId,
        isDefault:true
    })

    if(!defaultAddress){
        return res.status(400).json({
            success:false,
            message:'default address not found'
        })
    }

    console.log(defaultAddress)
    const totalAmount = cart.reduce((acc, item)=>{
        return acc + (item.price.amount * item.quantity)
    },0)

    return res.status(200).json({
      success: true,
      message: "cart fetched successfully",
      totalAmount,
      cart,
      defaultAddress
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
};
