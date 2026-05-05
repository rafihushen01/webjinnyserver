import mongoose from "mongoose"
const userschema=new mongoose.Schema({
name:{
    type:String,
    required:true,
    
},
email:{

    type:String,
    unique:true,
    required:true
},
avatar:{


    type:String
},
credits:{

    type:Number,
    default:140,
    min:0
},
plan:{

    type:String,
    enum:["Free",'Pro',"Max","Enterprise"],
    default:"Free"
}












},{timestamps:true})
const User=mongoose.model("User",userschema)
export default User