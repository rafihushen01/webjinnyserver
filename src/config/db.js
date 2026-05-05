import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config()
const mongourl=process.env.MONGO_URL
 export const connectdb=async () => {
    try {
        await mongoose.connect(mongourl)
        console.log("Mongodb Connected")
    } catch(err){


        console.log(`Mongodb Error :${err}`)
    }
        
    }
 
