import User from "../models/user.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()
const secretkey=process.env.JWT_SECRET
export const googleauthsignup=async (req,res) => {
    try {
        const {name,email,avatar}=req.body
        if(!name){
            return res.status(400).json({
                message:"Name is required"
            })
        }
        if(!email){

            return res.status(400).json({

                message:"Email is required"
            })

        }
        const user=await User.findOne({email})
        if(user){

            return res.status(400).json({message:"User already exists"})
        }
        if(!user){

            let user=await User.create({
                name,email,avatar
            })
        }
            const token=await jwt.sign({id:user._id},secretkey,{expiresIn:"7d"})
            res.cookie("token",token,{
                httpOnly:true,
                secure:false,
                sameSite:"strict",
                maxAge:7*24*60*60*1000
            })
            return res.status(200).json({message:"User created successfully",user,success:true})
    } catch (error) {
        res.status(500).json({message:`google auth internal server error: ${error.message}`})
    }
    
}
export const googleauthsignin=async (req,res) => {
    try {
        const {email}=req.body
        if(!email){
            return res.status(400).json({
                message:"Email is required"
            })
        }
        const user=await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"User does not exist"})
        }
        const token=await jwt.sign({id:user._id},secretkey,{expiresIn:"7d"})
        res.cookie("token",token,{
            httpOnly:true,
            secure:false,
            sameSite:"strict",
            maxAge:7*24*60*60*1000
        })
        return res.status(200).json({message:"User signed in successfully",user,success:true})
    } catch (error) {
        res.status(500).json({message:`google auth internal server error: ${error.message}`})
    }
}
export const signout=async(req,res) => {
try {
    res.clearCookie("token")
    return res.status(200).json({message:"User signed out successfully",success:true})
    
} catch (error) {
    res.status(500).json({message:`Sign out internal server error: ${error.message}`})
}
}
