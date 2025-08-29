import { v2 as cloudinary } from 'cloudinary';
import env from 'dotenv'
env.config()


cloudinary.config({ 
    cloud_name: process.env.CLOUDINARY_CLOUDNAME as string, 
    api_key: process.env.CLOUDINARY_APIKEY as string, 
    api_secret: process.env.CLOUDINARY_APISECRET as string 
});

export default cloudinary