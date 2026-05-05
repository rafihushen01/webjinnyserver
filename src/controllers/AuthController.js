import User from "../models/user.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()
import { sendOtpEmail } from "../utils/resend.js";

const getDefaultAvatar = (gender) => {
  if (gender === "Female") return "/femaleavatar.png";
  if (gender === "Other") return "/otheravatar.png";
  return "/menavatar.png";
};
const secretkey=process.env.JWT_SECRET

export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) return res.status(400).json({ message: "Email required" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await OTP.deleteMany({ email });

    await OTP.create({
      email,
      otp,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });

    await sendOtpEmail(email, otp);

    return res.json({ success: true, message: "OTP sent" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};
export const registerWithOtp = async (req, res) => {
  try {
    const { name, email, password, gender, otp } = req.body;

    const record = await OTP.findOne({ email });

    if (!record) return res.status(400).json({ message: "OTP not found" });

    if (record.otp !== otp)
      return res.status(400).json({ message: "Invalid OTP" });

    if (record.expiresAt < new Date())
      return res.status(400).json({ message: "OTP expired" });

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      gender,
      avatar: getDefaultAvatar(gender),
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
    });

    return res.json({
      success: true,
      message: "Registration successful",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// 🔥 LOGIN (PASSWORD BASED)
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
    });

    return res.json({
      success: true,
      message: "Login successful",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const googleauthsignup = async (req, res) => {
  try {
    console.log("🔥 BODY:", req.body);

    const { name, email, avatar } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name & Email required",
      });
    }

    let user = await User.findOne({ email });

    // ✅ Create if not exists
    if (!user) {
      user = await User.create({
        name,
        email,
        avatar,
      });

      console.log("✅ USER CREATED:", user);
    } else {
      console.log("⚡ USER EXISTS:", user);
    }

    // 🚨 SAFETY CHECK
    if (!user || !user._id) {
      console.log("❌ USER INVALID:", user);
      return res.status(500).json({
        success: false,
        message: "User creation failed",
      });
    }

    // ✅ TOKEN
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    console.log("🔐 TOKEN CREATED");

    // ✅ COOKIE
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Google Auth Success",
      user,
    });

  } catch (error) {
  console.log("❌❌❌ BACKEND CRASH DETECTED ❌❌❌");
  console.log("MESSAGE:", error.message);
  console.log("STACK:", error.stack);
  console.log("FULL ERROR:", error);

  return res.status(500).json({
    success: false,
    message: error.message,
  });
}}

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
