import { NextFunction, Request, Response } from "express";
import { productService } from "./product.service";
import sendResponse from "../../utils/sendResponse";

const createProduct = async (req: Request, res: Response, next: NextFunction)=>{
    try {
        const result = await productService.createProduct(req.body);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Product created successfully",
            data: result
        })
    } catch (error) {
        next(error)
    }
}


export const productController = {
    createProduct
}