import { Router } from "express";
import { deleteBook, getAllBooks, getSingleBook, registerBook, updateBook } from "../controllers/book.controller.ts";

import multer from "multer";
import path from "node:path";
import { fileURLToPath } from "node:url";
import verifyToken from "../middlewares/verifyToken.ts";

const __filename=fileURLToPath(import.meta.url)
const __dirname=path.dirname(__filename)

const upload=multer({

    dest:path.resolve(__dirname,"../public/data/uploads"),
    limits:{fileSize:3e7} //30mb file
})

const bookRouter=Router()

console.log('book router loaded');


bookRouter.post('/register', verifyToken,upload.fields([
    {name:"coverImage",maxCount:1},
    {name:"file",maxCount:1}
]),registerBook)

bookRouter.get('/all',getAllBooks)

bookRouter.put('/:bookid',verifyToken,updateBook)
bookRouter.delete("/:bookid",verifyToken,deleteBook)

bookRouter.get("/:bookid",getSingleBook)


bookRouter.get('/test',(req,res)=>{
    return res.status(200).json({
        msg:"this is a test route"
    })
})

export default bookRouter