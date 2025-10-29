import Bus from "../models/Bus.model.js"

export const addBusses = async(req,res)=>{
    try {
        const addbus = await Bus.create(req.body)
        res.json({message:"Bus Added",addbus})
    } catch (error) {
        console.log(err)
    }
}

export const getAllBusses = async(req,res)=>{
    try {
        const allbus = await Bus.find()
        res.json({message:"Get All Busses",allbus})
    } catch (error) {
        console.log(error)
    }
}