import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import ConnectDb from './configs/DbConnection.js'
import userRouter from './routes/userRoute.js'
import adminRouter from './routes/adminRoute.js'
import path from "path";
import { fileURLToPath } from "url";


dotenv.config()

ConnectDb()

const app = express()
app.use('/uploads', express.static('uploads')); 

app.use(express.json())
app.use(express.urlencoded({ extended: true }))


app.use(cors())

app.get('/',(req,res)=>{
    res.send({status:true,message:"api working"})
    console.log("api working")
})
app.use('/api/users',userRouter)
app.use('/api/admin',adminRouter)
const PORT = process.env.PORT || 10000
app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);
    
})