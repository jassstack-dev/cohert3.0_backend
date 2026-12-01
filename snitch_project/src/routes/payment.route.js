import express from 'express'
import { getMeMiddleware } from '../middlewares/auth.middleware.js'
import { createPaymentController } from '../controllers/payment.controller.js'

const route = express.Router()


route.post('/create-order', getMeMiddleware, createPaymentController)

export default route