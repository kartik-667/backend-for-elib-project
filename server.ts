import app from "./src/app.ts";
import dotenv from 'dotenv'
import connectDB from "./config/db.ts";
dotenv.config()


const startServer=async ()=>{
    const port=process.env.PORT || 3000
    app.listen(port,()=>{
        console.log("server running on given PORT");
        
    })
    await connectDB()
}
startServer()
