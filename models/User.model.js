import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    useName:{
        type:String,
    },
    email:{
        type:String
    },
    password:{
        type:String
    },
    walletBalance:{
        type:Number
    }
})

const User = mongoose.model("User",userSchema)
export default User