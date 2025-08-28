import type { Request, Response } from "express"
import bookModel from "../models/book.model.ts"
import cloudinary from "../src/cloudinary.ts";
import multer from "multer";

const registerBook=async (req:Request,res:Response)=>{
try {
    console.log('uploaded files -> ',req.files);

    const files=req.files as {[fieldname:string]:Express.Multer.File[]}
    const coverImageMimeType=files.coverImage[0]?.mimetype.split('/').at(-1)

    const uploadResult=await cloudinary.uploader.upload(fileURLToPath,{
        filename_override:filename,
        folder:"book-covers",
        format:coverImageMimeType,
    })
    
    

    
} catch (error) {
    console.log("error",error);
    return res.status(500).json({
        msg:"some error while registering books"
    })
    
}
}

export {registerBook}