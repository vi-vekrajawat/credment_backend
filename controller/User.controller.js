import User from "../models/User.model.js"
import jwt from "jsonwebtoken"

export const ragister = async (req, res) => {
    try {
        const userRagister = await User.create(req.body)
        const token = jwt.sign({id:userRagister._id},process.env.SECRET_KEY,{expiresIn:"60h"})
         res.cookie("token", token, {
          httpOnly: true,
          sameSite: "Strict",
          maxAge: 12 * 60 * 60 * 1000
        });

        res.json({ message: "USer Ragister", userRagister,token })
    } catch (error) {
        console.log(err)
    }
}

export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userFind = await User.findOne({ email });

    if (!userFind) {
      return res.json({ message: "User does not exist" });
    }

    if (password !== userFind.password) {
      return res.json({ message: "Wrong Password" });
    }

    const token = jwt.sign({ id: userFind._id }, process.env.SECRET_KEY, {
      expiresIn: "60h",
    });

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "Strict",
      maxAge: 12 * 60 * 60 * 1000,
    });

    res.json({success:true, message: "User Login Successfully", userFind });
  } catch (error) {
    console.log(error);
  }
};

export const userWalletBalance = async(req,res)=>{
    try {
        const id = req.user.id
        const findwalletbalance = await User.findOne({_id:id})
        res.json({message:"Your Wallet balance is",balance:findwalletbalance.walletBalance})
    } catch (error) {
        console.log(error)
    }
}