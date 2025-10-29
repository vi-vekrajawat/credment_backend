import express from "express"
import { busBook, userBus } from "../controller/Booking.controller.js"
import { Auth } from "../auth/UserAunthenticate.js"

const bookingRouter = express()

bookingRouter.post("/book-bus",Auth,busBook)
bookingRouter.get("/user/bus", Auth, userBus);

export default bookingRouter