import Razorpay from 'razorpay';


export const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
})

export const createPaymentOrder =async (amount, receiptId)=>{
    const options = {
        amount: amount * 100,
        currency: "INR",
        receipt: receiptId.toString()
    }

    const paymentOrder = await razorpay.orders.create(options)
   

    return paymentOrder
}