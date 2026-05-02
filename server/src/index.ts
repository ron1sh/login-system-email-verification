import express from "express";
import cors from "cors";
import authRouter from "./router/auth";

const app=express();
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
    }))
app.use(express.json());

app.use("/api/auth",authRouter);

app.listen(5000,()=>{
    console.log("app is running on port 5000");
})