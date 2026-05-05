import express from 'express';
const app=express()
import dotenv from 'dotenv'
import { connectdb } from '../config/db.js';
import cors from "cors"

dotenv.config()
import cookieparser from "cookie-parser"
const port=process.env.PORT || 5000
import authrouter from "../routers/authroute.js"

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieparser())
app.use(cors({
methods:["GET","POST","PUT","DELETE","PATCH"],
origin:[
"http://localhost:5173",
"http://localhost:5174",
"https://webjinnyy.vercel.app"
],
credentials:true
}))
app.use("/api/auth",authrouter)

app.listen(port,()=>{



    console.log(`server is running on ${port}`)
    connectdb()
})
