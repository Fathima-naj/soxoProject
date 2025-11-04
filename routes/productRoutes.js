import express from 'express'

import { addProduct, getProduct, updateProduct } from '../controller/addProduct.js'
// import isAdmin from '../middleware/adminAuth.js'
// import { authenticate } from '../middleware/auth.js'

const productRouter=express.Router()
productRouter.get('/getProduct',getProduct)
productRouter.post('/addProduct',addProduct,)
productRouter.patch('/updateProduct',updateProduct)

export default productRouter