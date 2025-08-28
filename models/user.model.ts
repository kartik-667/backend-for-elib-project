import mongoose from "mongoose";
import bcrypt from "bcryptjs";


const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
},{timestamps:true})

userSchema.pre("save",async function (next){
    try {
        if(!this.isModified("password")) return next();

        const salt=await bcrypt.genSalt(10)
        const hashed=await bcrypt.hash(this.password as string,salt)
        this.password=hashed
        next()

        
    } catch (error) {
        console.log('error occured while saving');
        
        next(error as any)
    }

})

export const userModel=mongoose.model('user',userSchema)
