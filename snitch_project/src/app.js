import express from 'express'
import cookieParser from "cookie-parser";
import cors from 'cors'
import connectToDb from './config/db.js';
import router from './routes/auth.routes.js';
import productsRouter from './routes/products.routes.js';
import cartRouter from './routes/cart.routes.js'
import wishlistRouter from './routes/wishlist.routes.js'
import addressRouter from './routes/address.route.js'
import orderRouter from './routes/order.route.js'
import paymentRouter from './routes/payment.route.js'


await connectToDb()
const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://127.0.0.1:5500"
}))


// auth routes
app.use('/api/auth', router)
app.use('/api/products', productsRouter)
app.use('/api/cart', cartRouter)
app.use('/api/wishlist', wishlistRouter)
app.use('/api/address', addressRouter)
app.use('/api/order', orderRouter)
app.use('/api/payment', paymentRouter)



export default app;