import express, { urlencoded } from 'express'
import http from 'http'
import connectDB from './config/db.js'
import dotenv from 'dotenv'
import userRoutes from './routes/userRoutes.js'
import productRoutes from './routes/productRoutes.js'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app=express()
dotenv.config();

const server=http.createServer(app)
connectDB();
cookieParser();
app.use(cors({
    methods:["GET","POST","PUT","PATCH","DELETE"],
    origin:" http://localhost:5173/",
    withCredentials:true
}))

app.use(express.json())
app.use(express.urlencoded())

app.use('/api/user',userRoutes)
app.use('/api/product',productRoutes)

server.listen(5000,console.log('running...'))