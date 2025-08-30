import { Router } from "express";
import { registerBook, updateBook } from "../controllers/book.controller.ts";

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


bookRouter.post('/register', verifyToken,upload.fields([
    {name:"coverImage",maxCount:1},
    {name:"file",maxCount:1}
]),registerBook)

bookRouter.put('/:bookid',verifyToken,updateBook)

export default bookRouter