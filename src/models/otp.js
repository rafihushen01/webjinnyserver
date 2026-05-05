// models/otp.js
import mongoose from "mongoose";

const otpschema = new mongoose.Schema({
  email: String,
  otp: String,
  expiresAt: Date,
});

const OTP = mongoose.model("OTP", otpschema);
export default OTP;