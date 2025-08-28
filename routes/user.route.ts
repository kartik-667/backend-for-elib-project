import { Router } from "express";
import { registerUser, signInuser, signOut } from "../controllers/user.controller.ts";
import verifyToken from "../middlewares/verifyToken.ts";
import { config } from "dotenv";
config()

const userRouter=Router()

userRouter.post("/register",registerUser)

userRouter.post("/signin",signInuser)
userRouter.post("/signout",signOut)

userRouter.get("/profile",verifyToken,(req,res)=>{
    return res.status(200).json({
        msg:"profile page found",
        user:req.user
    })
})

export default userRouter
