import app from "./src/app.ts";
import dotenv from 'dotenv'
dotenv.config()


const startServer=()=>{
    const port=process.env.PORT || 3000
    app.listen(port,()=>{
        console.log("server running on given PORT");
        
    })
}
startServer()
