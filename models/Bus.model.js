import mongoose from "mongoose";

const busSchema = new mongoose.Schema({
    name:{
        type:String
    },
    from:{
        type:String
    },
    to:{
        type:String
    },
    fare:{
        type:Number
    }
})

const Bus = mongoose.model("Bus",busSchema)

export default Bus