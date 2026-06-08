import { Product } from "../../models/product.model"

const createProduct = async(payload)=>{
    const product = await Product.create(payload);
    const result = await product.save();
    return result;
}


export const productService = {
    createProduct
}