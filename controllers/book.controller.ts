import type { Request, Response } from "express";
import bookModel from "../models/book.model.ts";
import cloudinary from "../src/cloudinary.ts";
import multer from "multer";
import path from "node:path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import fs from "node:fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const registerBook = async (req: Request, res: Response) => {
  try {
    const { title, genre } = req.body;
    console.log("uploaded files -> ", req.files);

    const files = req.files as { [fieldname: string]: Express.Multer.File[] };

    const coverImageMimeType = files.coverImage[0]?.mimetype.split("/").at(-1);

    const filename = files.coverImage[0]?.filename;

    const filepath = path.resolve(
      __dirname,
      "../public/data/uploads",
      filename
    );

    const uploadResult = await cloudinary.uploader.upload(filepath, {
      filename_override: filename,
      folder: "book-covers",
      format: coverImageMimeType,
    });

    //this is pdf
    const bookfilename = files.file[0]?.filename;
    const bookfilepath = path.resolve(
      __dirname,
      "../public/data/uploads",
      bookfilename
    );

    const bookfileuploadresult = await cloudinary.uploader.upload(
      bookfilepath,
      {
        resource_type: "raw",
        filename_override: bookfilename,
        folder: "book-pdfs",
        format: "pdf",
      }
    );
    // title auth cover genre pdffile
    const newbook = await bookModel.create({
      title,
      genre,
      author: req.user.userid,
      coverImage: uploadResult.secure_url,
      file: bookfileuploadresult.secure_url,
    });

    //delete temporary files
    try {
      await fs.promises.unlink(filepath);
      await fs.promises.unlink(bookfilepath);
    } catch (error) {
      console.log("some error in deleteing tmp files");
    }

    if (newbook) {
      return res.status(201).json({
        id: newbook._id,
      });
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
    console.log("error", error);
    return res.status(500).json({
      msg: "some error while registering books",
    });
  }
};

const updateBook = async (req: Request, res: Response) => {
  try {
    console.log("updatebook route was hit");

    const bookid = req.params.bookid;
    console.log("bookid is", bookid);

    const { title, genre } = req.body;
    const user = req.user;

    const bookobj = await bookModel.findOne({ _id: bookid });
    if (!bookobj) {
      return res.status(402).json({
        msg: `book not found with id ${bookid} `,
      });
    }

    //check whether user is book owner or not
    if (bookobj.author.toString() !== user.userid.toString()) {
      return res.status(403).json({
        msg: "User not authorised",
      });
    }

    const files = req.files as { [fieldname: string]: Express.Multer.File[] };

    let compleCoverImage = "";
    if (files.coverImage) {
        
    const filename = files.coverImage[0]?.filename;

      const coverImageMimeType = files.coverImage[0]?.mimetype
        .split("/")
        .at(-1);

        const filepath = path.resolve(
      __dirname,
      "../public/data/uploads",
      filename
    );
    compleCoverImage=filename

    const uploadResult = await cloudinary.uploader.upload(filepath, {
      filename_override: compleCoverImage,
      folder: "book-covers",
      format: coverImageMimeType,
    });

    compleCoverImage=uploadResult.secure_url;
    await fs.promises.unlink(filepath)


    }

    let completeFileName=""
    if(files.file){
        const bookfilepath = path.resolve(
            __dirname,
            "../public/data/uploads",
            files.file[0]?.filename
        );
        
        const bookfilename = files.file[0]?.filename;

        completeFileName=bookfilename

    const bookfileuploadresult = await cloudinary.uploader.upload(
      bookfilepath,
      {
        resource_type: "raw",
        filename_override: completeFileName,
        folder: "book-pdfs",
        format: "pdf",
      }
    );

    completeFileName=bookfileuploadresult.secure_url

    await fs.promises.unlink(bookfilepath)

    }

    const updatedBook=await bookModel.findOneAndUpdate({_id:bookid},{
        title:title,
        genre:genre,
        coverImage:compleCoverImage ? compleCoverImage : bookobj.coverImage,
        file:completeFileName ? completeFileName : bookobj.file
    },{
        new:true
    })


    return res.status(200).json({
      msg: "book updated",
      updatedBook:updatedBook,
    });
  } catch (error) {
    console.log(error);
    return res.status(403).json({
      msg: "some error while updating book",
    });
  }
};

const getAllBooks=async (req:Request,res:Response)=>{
    try {
      console.log('all book api was hit');
      
        const books=await bookModel.find()
        if(books.length ===0){
            return res.status(400).json({
                msg:"no books found, add some"
            })
        }

        return res.status(200).json({books})
        
    } catch (error) {
        console.log("error");
        return res.status(500).json({
            msg:error
        })
        
        
    }

}

const deleteBook=async(req:Request,res:Response)=>{
  try {
    const bookid=req.params.bookid
    //check whether user is actually owner or not
    const user=req.user
    const bookobj=await bookModel.findById(bookid)
    if(!bookobj){
      return res.status(400).json({
        msg:"no book found with given id "
      })
    }

    if (bookobj.author.toString() !== user.userid.toString()) {
      return res.status(403).json({
        msg: "User not authorised",
      });
    }

    const coverimageurl=bookobj.coverImage.split('/')
    const coverimagepath=coverimageurl.at(-2) + "/" + coverimageurl.at(-1)
    //now remove the dot
    const updatedcoverpath=coverimagepath.split('.').at(0) as string

    //pdf 
    const filepathurl=bookobj.file.split('/')
    const finalfilepath=filepathurl.at(-2) + "/" + (filepathurl.at(-1)) as string

    try {
      await cloudinary.uploader.destroy(finalfilepath,{
        resource_type:"raw",
      })
      await cloudinary.uploader.destroy(updatedcoverpath)
      
    } catch (error) {
      console.log('error while deleting from cloudinary',error);
      
      
    }




    const result=await bookModel.deleteOne({
      _id:bookid
    })

    if (result.deletedCount === 0) {
      return res.status(500).json({
        msg: "Failed to delete book"
      });
    }

    return res.status(204).json({
      msg:"book deleted successfully"
    })
    
  } catch (error) {
    console.log("error while deleting book");
    return res.status(500).json({
        msg:error
    })
    
  }

}

const getSingleBook=async (req:Request,res:Response)=>{
  try {
    const bookid=req.params.bookid

    const result=await bookModel.findById(bookid)
    return res.status(200).json({
      book:result
    })
    
  } catch (error) {
    console.log("error while getting book",error);
    return res.status(500).json({
        msg:error
    })
    
  }
}

export { registerBook, updateBook,getAllBooks, deleteBook, getSingleBook };
