import express from 'express'
import { getMeMiddleware } from '../middlewares/auth.middleware.js'
import { createPaymentController, verifyPaymentController } from '../controllers/payment.controller.js'

const route = express.Router()


route.post('/create', getMeMiddleware, createPaymentController)
route.post('/verify', getMeMiddleware, verifyPaymentController)

export default route