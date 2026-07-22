import express from "express";
import cors from 'cors'
import helmet from "helmet";
import cookieParser from "cookie-parser";
import connectDB from "./db.js";
import authRouter from './routers/authRouter.js'


const app = express();
const PORT = 8000;
app.use(cors());
app.use(helmet())
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use("/api/auth",authRouter)

// calling the DB function to connect the Database
connectDB()

app.get('/',(req,res) => {
    res.json({message : "Hello from Server"})
})

app.listen(PORT,() => {
    console.log(`Server Listening on the port : http://localhost:${PORT}`)
})