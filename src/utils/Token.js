import jwt from "jsonwebtoken"
import dotenv from 'dotenv'
dotenv.config()
const secretkey=process.env.SECRET_KEY
export const gentoken=async(userId)=>{

try {
    const token=await jwt.sign(userId,secretkey,{expiresIn:"7d"})
    return token
    
} catch (error) {
    throw new Error(`Error generating token: ${error.message}`)
}



}