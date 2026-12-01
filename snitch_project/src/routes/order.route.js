import {Router} from 'express'
import { createOrderController } from '../controllers/order.controller.js'
import { getMeMiddleware } from '../middlewares/auth.middleware.js'

const router = Router()


router.post('/create-order',getMeMiddleware, createOrderController)

export default router