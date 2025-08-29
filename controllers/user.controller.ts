import type { Request, Response } from "express";
import { userModel } from "../models/user.model.ts";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'

export const registerUser=async (req:Request,res:Response)=>{
    try {
        const {name, email,password}=req.body

        if(!name || !email || !password) return res.status(401).json({
            msg:"all fields are required"
        })

        const userexist=await userModel.findOne({email})
        if(userexist) return res.json(400).json({
            msg:"user already exist with the email"
        })

        const newuser=await userModel.create({
            name,email,password
        })

        
        if(newuser){
            return res.status(201).json({
                msg:"new user created",
                userid:newuser._id
            })
        }

        // return res.status(201).json({
        //     msg:"user registered",
        //     user:{name,email,password}
        // })
        
    } catch (error) {
        console.log("some error while registering user",error);
        return res.status(500).json({
            err:error
        })
        
    }


} 

export const signInuser=async (req:Request,res:Response)=>{
    try {
        const {email,password}=req.body

        if(!email || !password){
            return res.status(401).json({
                msg:"fill all the fields"
            })
        }

        const user=await userModel.findOne({email})
        if(!user){
            return res.status(402).json({
                msg:"email/password incorrect"
            })
        }

        if(user){
            //check password
            const check=await bcrypt.compare(password,user.password)
            if(check){
                const token=jwt.sign({userid:user._id},process.env.JWT_SECRET as string)
                res.cookie("token",token,{
                    httpOnly:true, //we can prevent attack by not accessing js
                })

                return res.status(200).json({
                    msg:"signed in successfully",
                    token:token
                })

            }else{
                return res.status(402).json({
                    msg:"email or password incorrect"
                })

            }



        }
        
    } catch (error) {
        console.log("some error while signing in user",error);
        return res.status(500).json({
            err:error
        })
        
    }

}

export const signOut=(req:Request,res:Response)=>{
    try {
        if(req.user){
            req.user=""
            
        }
        res.clearCookie("token")
        return res.status(200).json({
            msg:"signed out successfully"
        })
        
    } catch (error) {
        console.log("some error while signing out user",error);
        return res.status(500).json({
            err:error
        })
    }
}
 