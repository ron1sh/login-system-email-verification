import { Worker } from "bullmq";
import { Resend } from "resend";
import "dotenv/config";

const resend=new Resend(process.env.EMAIL_API);
console.log("worker is running")
const worker=new Worker(
    "email",
    async (job)=>{
        try{
            if(job.name==="send-otp"){
            const {email,otp}=job.data;
            const result= await resend.emails.send({
                from:"onboarding@resend.dev",
                to:"yourdomain@yourdomain.com",
                subject:"Your OTP",
                html:`<p> Your code is <b>${otp}</b></p>`
            });
            console.log(result);
        }
        }catch(err){
            console.error("🔥 Worker error:", err);
            throw err;
        }
    },
    {
        connection:{
            url: "redis://localhost:6379"
        },
    }
);

worker.on("completed",(job)=>{
    console.log("job completed");
})

worker.on("failed", (job, err) => {
  console.error("Job failed");
});