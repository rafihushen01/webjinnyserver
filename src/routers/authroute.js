import express from "express";
import {
  googleauthsignin,
  googleauthsignup,
  signout,
} from "../controllers/AuthController.js";
const authrouter = express.Router();
authrouter.post("/googleauth/signup", googleauthsignup);
authrouter.post("/googleauth/signin", googleauthsignin);
authrouter.post("/signout", signout);
export default authrouter;
