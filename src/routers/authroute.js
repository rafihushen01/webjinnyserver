import express from "express";
import {
  googleauthsignin,
  googleauthsignup,
  login,
  registerWithOtp,
  sendOtp,
  signout,
} from "../controllers/AuthController.js";
const authrouter = express.Router();
authrouter.post("/googleauth/signup", googleauthsignup);
authrouter.post("/googleauth/signin", googleauthsignin);
authrouter.post("/signout", signout);
authrouter.post("/send-otp", sendOtp);
authrouter.post("/register", registerWithOtp);
authrouter.post("/login", login);
export default authrouter;
