import express from "express"
import { addBusses, getAllBusses } from "../controller/Bus.controller.js"

const busRouter = express()

busRouter.post('/add-bus',addBusses)
busRouter.get("/get-all-bus",getAllBusses)
export default busRouter