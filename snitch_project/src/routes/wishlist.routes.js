import {Router} from 'express'
import { getMeMiddleware } from '../middlewares/auth.middleware.js'
import { addWishlist, deleteParticularProductController, deleteWishlistController, getWishlistController } from '../controllers/wishlist.controller.js'

const router = Router()

router.post('/add', getMeMiddleware, addWishlist)
router.get('/', getMeMiddleware, getWishlistController)
router.delete('/', getMeMiddleware, deleteWishlistController)
router.delete('/delete/:productId', getMeMiddleware, deleteParticularProductController)


export default router
