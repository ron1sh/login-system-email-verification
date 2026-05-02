import type { Request,Response } from "express";
import redis from "../lib/redis";
import prisma from "../lib/prisma";
import bcrypt from "bcrypt";
import { emailqueue } from "../lib/queue";
export const logincode=async (req:Request,res:Response)=>{

    try{
        const {email,password,name}=req.body;
        console.log("data received");

        if (!email || !password ||!name) {
            return res.status(400).json({ message: "Invalid input" });
        }
        if (!email.includes("@")) {
            return res.status(400).json({ message: "Invalid email" });
        }

        const existing=await prisma.user.findUnique({where:{email}});

        if(existing){
            console.log("user already exists")
            return res.status(400).json({message:"User already exists"});
        }

        const key=`otp:${email}`;
        
        const otp=Math.floor(1000 + Math.random() * 9000).toString();
        console.log("otp generated");

        const hashpassword=await bcrypt.hash(password,10);

        await redis.setEx(key,300,
            JSON.stringify({
            otp,name,password:hashpassword,email
        }));

        await emailqueue.add("send-otp",{
            email,otp
        },{
            removeOnComplete: true,
            removeOnFail: true
        })
        console.log("job added to queue");

        res.status(200).json({message:"OTP sent"});

    }catch(err){
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
}


export const verifyotp= async(req:Request,res:Response)=>{
    try{
        const {otp,email}=req.body;

        const key=`otp:${email}`;

        const data= await redis.get(key);
    
        if(!data){
            return res.status(400).json({message:"OTP expired"});
        }

        const parsed=JSON.parse(data);

        if(parsed.otp!==String(otp)){
            return res.status(400).json({ message: "Invalid OTP" });
        }

        const existing = await prisma.user.findUnique({where: { email: parsed.email },});

        if (existing) {
        return res.status(400).json({ message: "User already exists" });
        }

        await redis.del(key);

        if (!parsed.email || !parsed.password || !parsed.name) {
            return res.status(400).json({ message: "Invalid session data" });
        }
        await prisma.user.create({
            data:{
                email:parsed.email,
                name:parsed.name,
                password:parsed.password
            },
        })
        
        console.log("user created");

        res.status(200).json({message:"account created"});
    }catch(err){
        console.log(err);
        res.status(500).json({ message: "Server error" });
    } 
}

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Invalid input" });
        }

        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        res.status(200).json({
            message: "Login successful",
            user: {
                email: user.email,
                name: user.name
            }
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
};