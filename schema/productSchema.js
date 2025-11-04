
import mongoose from "mongoose";

const ProductSchema=new mongoose.Schema(
    {
    productName:{type:String},
    price:{type:Number}
})

const Product=mongoose.model('Product',ProductSchema)
export default Product;