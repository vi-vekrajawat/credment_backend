import express from "express"
import { ragister, userLogin, userWalletBalance } from "../controller/User.controller.js"
import { Auth } from "../auth/UserAunthenticate.js"

const userRouter = express()

userRouter.post('/ragister',ragister)
userRouter.post('/login', userLogin)
userRouter.get("/user/wallet",Auth,userWalletBalance)
export default userRouter