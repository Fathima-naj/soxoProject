import Product from "../schema/productSchema.js"
import { productService, updateProductService } from "../service/productService.js"

export const getProduct=async(req,res)=>{
 try {
    
 const product=await Product.find()
 console.log(product)
 res.status(200).json({message:"product list",product:product})
 } catch (error) {
    res.status(500).json({message:"server error",error})
 }
}

export const addProduct=async(req,res)=>{
const product=req.body

console.log(product)
const data=await productService(product)
res.json({message:"product created successfully",data})
}


export const updateProduct=async(req,res)=>{
    const {_id,...updateItems}=req.body
    if(!_id){
        console.error('product is not found')
    }
    const updateProduct=await updateProductService(_id,updateItems)
    res.status(200).json({message:"Produc updated successfully",updateProduct})
}
