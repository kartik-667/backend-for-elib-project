import mongoose  from "mongoose";

const connectDB=async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL as string)
        console.log("DB connected successfully");
        
    } catch (error) {
        console.log('error while connecting DB',error);
        process.exit(1)
        
    }
}

export default connectDB