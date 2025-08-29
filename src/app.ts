import express, { type NextFunction, type Request, type Response} from 'express'
import type { HttpError } from 'http-errors'
import {config} from 'dotenv'
import createHttpError from 'http-errors'
import userRouter from '../routes/user.route.ts'
import bookRouter from '../routes/book.route.ts'
import cookieparser from 'cookie-parser'
config()

const app=express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieparser())


app.get("/",(req,res)=>{
    const error=createHttpError(400,"something went wrong")
    throw error;
    res.json({"data":"this is home page"})
})

app.use('/api/users',userRouter)
app.use('/api/books',bookRouter)




//global error handler
//as this is a global middleware, so it will run before
//each and every route ...
app.use((err:HttpError,req:Request,res:Response,next:NextFunction)=>{
    const statusCode=err.statusCode || 500;

    return res.status(statusCode).json({
        message:err.message,
        errStack:process.env.NODE_ENV === "development" ? err.stack : ""

    })

})

export default app
