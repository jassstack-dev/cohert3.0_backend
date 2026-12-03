import productModel from "../model/products.model.js"
import { razorpay } from "../services/payment.service.js"

export const createPaymentController = async (req,res)=>{
try {

    const {amount, currency, cartId} = req.body

    console.log(amount, currency)

if(!amount){
    return res.status(400).json({
        message: 'amount is required'
    })
}

if(currency !== 'INR'){
    return res.status(400).json({
        success:false,
        message: "currency always in INR"
    })
}

const product = await productModel.findOne({
    _id: productId
})

console.log('product id -->', productId)
console.log(product)

if(!product){
    return res.status(400).json({
        success:false,
        message:'product not found'
    })
}

const options = {
    amount : amount * 100, // in paise
    currency : currency,
    receipt: `rcpt_${Date.now()}`
}

const order = await razorpay.orders.create(options)

res.json(order)
} catch (error) {
    return res.status(500).json({
        success: false,
        mesage: 'internal server error'
    })
    
}

}