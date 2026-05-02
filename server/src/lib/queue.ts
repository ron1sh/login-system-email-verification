import { Queue } from "bullmq";

export const emailqueue= new Queue("email",{
    connection:{
        url: "redis://localhost:6379"
    }
})