import type { Request, Response } from "express"
import bookModel from "../models/book.model.ts"
import cloudinary from "../src/cloudinary.ts";
import multer from "multer";
import path from "node:path"
import { fileURLToPath } from "url";
import { dirname } from "path";
import fs from 'node:fs'

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


const registerBook=async (req:Request,res:Response)=>{
try {
    const {title,genre}=req.body
    console.log('uploaded files -> ',req.files);

    const files=req.files as {[fieldname:string]:Express.Multer.File[]}

    const coverImageMimeType=files.coverImage[0]?.mimetype.split('/').at(-1)

    const filename=files.coverImage[0]?.filename

    const filepath=path.resolve(__dirname,"../public/data/uploads",filename)


    const uploadResult=await cloudinary.uploader.upload(filepath,{
        filename_override:filename,
        folder:"book-covers",
        format:coverImageMimeType,
    })

    //this is pdf
    const bookfilename=files.file[0]?.filename
    const bookfilepath=path.resolve(__dirname,"../public/data/uploads",bookfilename)

    const bookfileuploadresult=await cloudinary.uploader.upload(bookfilepath,{
        resource_type:"raw",
        filename_override:bookfilename,
        folder:"book-pdfs",
        format:"pdf"
    })
// title auth cover genre pdffile
    const newbook=await bookModel.create({
        title,
        genre,
        author:"68aec08a0fe5f26f41e8c6f2", //change it later as per jwt
        coverImage:uploadResult.secure_url,
        file:bookfileuploadresult.secure_url,


    })

    //delete temporary files
    try {
        await fs.promises.unlink(filepath)
        await fs.promises.unlink(bookfilepath)
        
    } catch (error) {
        console.log("some error in deleteing tmp files");
        
        
    }

      if(newbook){
        return res.status(201).json({
            id:newbook._id
        })
      }

    // if(uploadResult && bookfileuploadresult){
    //     console.log({uploadResult,bookfileuploadresult});
        
    //     return res.status(201).json({
    //         msg:"book registered successfully",
    //         coverimage:uploadResult,
    //         pdfdata:bookfileuploadresult
    //     })
    // }
    
    

    
} catch (error) {
    console.log("error",error);
    return res.status(500).json({
        msg:"some error while registering books"
    })
    
}
}


export {registerBook}