const express=require("express")
const ConnectDB = require("./config/configdb")
const mongoose=require("mongoose")
const dotenv=require("dotenv")
dotenv.config()
const router = require("./routes/userRoute")
const app=express()
app.use(express.json())
ConnectDB()
app.use("/auth",router)
const PORT=process.env.PORT||5000
app.listen(PORT,()=>{
    console.log(`Server Started At PORT ${PORT}`)
})