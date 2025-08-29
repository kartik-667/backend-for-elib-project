import type { Request, Response, NextFunction } from 'express';
import jwt, { type JwtPayload } from 'jsonwebtoken'
import { config
    
 } from 'dotenv';
 config()

const verifyToken=async (req:Request,res:Response,next:NextFunction)=>{
    try {
        // const authHeader=req.headers["Authorization"]
        // let token=authHeader && authHeader.split(" ")[1]
        // let token=typeof authHeader==="string" ? authHeader : undefined
        const token=req.cookies?.token
        
        if(!token){
            return res.status(401).json({ message: "Access Denied. No Token Provided." });
        }

        // if(token?.startsWith('Bearer ')){
        //     token=token.split(" ")[1] //1 index is token, 0th index is  "bearer"
        // }


        const decoded=jwt.verify(token,process.env.JWT_SECRET as string) as JwtPayload //this contains the user
        // console.log("decoded token is ",decoded.userid);
        
        req.user=decoded //sub contains the token
        // console.log("id is ",req.user.userid)
        next()
        
        
    } catch (error) {
        console.log('some err occured');
        return res.status(500).json({
            err:error
        })
        
    }


}

export default verifyToken