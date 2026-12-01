import {Router} from 'express'
import addressValidator, { validateAddress } from '../validator/address.validator.js'
import { getMeMiddleware } from '../middlewares/auth.middleware.js'
import { addAddressController, defaultAddressController, deleteParticularAddressController, getAllAddressController, ParticularAddressController, updateParticularAddressController } from '../controllers/address.controller.js'

const route = Router()



route.post('/add',getMeMiddleware, addressValidator,validateAddress, addAddressController)
route.get('/all',getMeMiddleware, getAllAddressController)
route.get('/:id',getMeMiddleware, ParticularAddressController)
route.delete('/:id',getMeMiddleware, deleteParticularAddressController)
route.patch('/:id/default',getMeMiddleware, defaultAddressController)
route.patch('/:id',getMeMiddleware, updateParticularAddressController)


export default route