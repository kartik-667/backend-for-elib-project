import type { Request, Response, NextFunction } from 'express';
import jwt, { type JwtPayload } from 'jsonwebtoken'
import { config
    
 } from 'dotenv';
 config()

const verifyToken=async (req:Request,res:Response,next:NextFunction)=>{
    try {
        const authHeader=req.headers["authorization"]
        // let token=authHeader && authHeader.split(" ")[1]
        let token=typeof authHeader==="string" ? authHeader : undefined

        if(token?.startsWith('Bearer ')){
            token=token.split(" ")[1]
        }

        if(!token){
            return res.status(401).json({ message: "Access Denied. No Token Provided." });
        }

        const decoded=jwt.verify(token,process.env.JWT_SECRET as string) as JwtPayload //this contains the user
        req.user=decoded
        next()
        
        
    } catch (error) {
        console.log('some err occured');
        return res.status(500).json({
            err:error
        })
        
    }


}

export default verifyToken