import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import cors from "cors"
import userRouter from "./routes/User.routes.js"
import busRouter from "./routes/Bus.routes.js"
import bookingRouter from "./routes/Booking.routes.js"

dotenv.config()
const app = express()

mongoose.connect(process.env.DB_URL).then((result) => {
    app.use(express.json())
    app.use(express.urlencoded({ extended: true }))
    app.use(cookieParser())
    app.use(
        cors({
            origin: "http://localhost:3001",
            // origin:"https://credment-frontend.onrender.com",
            credentials: true,
        })
    );
    app.use("/user", userRouter)
    app.use("/bus", busRouter)
    app.use('/booking', bookingRouter)

    app.listen(3000, () => {
        console.log("server started")
    })
}).catch((err) => {
    console.log(err)
})