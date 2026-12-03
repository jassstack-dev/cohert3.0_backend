import crypto from "crypto";
import paymentModel from "../model/payment.model.js";
import { getCheckoutData } from "../services/order.service.js";
import { createPaymentOrder } from "../services/payment.service.js";
import orderModel from "../model/order.model.js";

export const createPaymentController = async (req, res) => {
  try {
    console.log("PAYMENT CONTROLLER FILE LOADED");
    const userId = req.user._id;

    const receiptId = crypto.randomUUID();

    console.log("1. before service");

    const checkoutData = await getCheckoutData(userId);

    console.log("2. After service");
    const { cart, address, orderItems, totalAmount } = checkoutData;

    const razorpayOrder = await createPaymentOrder(totalAmount, receiptId);
    console.log(razorpayOrder);

    const payment = await paymentModel.create({
      user: userId,
      razorpayOrderId: razorpayOrder.id,
      amount: totalAmount,
      orderItems,
      currency: razorpayOrder.currency,
      status: "created",
    });

    return res.status(200).json({
      success: true,
      message: "payment created successfully",
      payment,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.log("SERVICE ERROR:", error);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyPaymentController = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;
  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  console.log("1. before service");


  const userId = req.user._id;
  const checkoutData = await getCheckoutData(userId);

  console.log("2. After service");
  const { cart, address, orderItems, totalAmount } = checkoutData;

  if (expected === razorpay_signature) {

    // update payment
   const payment =  await paymentModel.updateOne(
  { razorpayOrderId: razorpay_order_id },
  {
    $set: {
      razorpayPaymentId: razorpay_payment_id,
      status: "paid",
    },
  }
);


// update order 

const order = await orderModel.create({
     user: userId,
      items: orderItems,
      totalAmount,
      paymentMethod: "ONLINE",
      paymentStatus: "paid",
      status: "confirmed",
      defaultAddress: address._id,
})



return res.status(201).json({
    success:true,
    message: 'order placed successfully',
    order,
    payment
})
   
  } else {
    // ✗ signature mismatch - possible fraud, reject
    res.status(400).json({ status: "failed" });
  }
};
