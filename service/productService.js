import Product from "../schema/productSchema.js"

export const productService=async(product)=>{
 const existing = await Product.findOne({productName:product.productName})
 if(existing){
    throw new Error('product already exist')
 }
 const newProduct = new Product({
    productName:product.productName,
    price:product.price
 })
 const saved=await newProduct.save()
 return saved;
}

export const updateProductService=async(_id,updateItems)=>{
    const existingProduct=await Product.findById(_id)
    if(!existingProduct){
        throw new Error("Product is unavailable",400)
    }
    const data=await Product.findByIdAndUpdate(_id,{$set:{isDelete:false,...updateItems}},{new:true})
    return data
}