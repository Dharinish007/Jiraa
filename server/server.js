require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");


const connectDB = require("./config/db");
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health",(req,res)=>{
    res.status(200).json({ status : "ok",message : "Success"});
})

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`🔥Backend is running successfull ${PORT}⚡🎉`)
})
