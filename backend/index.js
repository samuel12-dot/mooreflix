import express, { urlencoded } from "express"
import path from "path"
import cookieParser from "cookie-parser"
import dotenv from "dotenv"


import connectDb from './config/db.js'
import userRoutes from "./routes/userRoutes.js"

//Configuration
dotenv.config() 
connectDb()


const app = express()


// middleware
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser()) 

const PORT = process.env.PORT || 3500

 
//Routes
app.use('/api/v1/users', userRoutes)

//
app.listen(PORT, () => console.log(`Server is running on port: ${PORT}`))