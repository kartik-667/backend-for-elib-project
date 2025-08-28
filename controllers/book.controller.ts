import type { Request, Response } from "express"
import bookModel from "../models/book.model.ts"

const registerBook=async (req:Request,res:Response)=>{
try {
    console.log('uploaded files -> ',req.files);
    
    

    
} catch (error) {
    console.log("error",error);
    return res.status(500).json({
        msg:"some error while registering books"
    })
    
}
}

export {registerBook}