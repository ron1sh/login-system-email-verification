import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function Signuppage(){
    const [email,setemail]=useState("");
    const [name,setname]=useState("");
    const [password,setpassword]=useState("");
    const [error,seterror]=useState("");
    const navigate=useNavigate();

    const handlesignup=async (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();

        if(!email||!name||!password){
            seterror("All fields are required");
            return;
        }
        if(!email.includes("@")){
            seterror("Enter a valid email");
            return;
        }
        if(password.length<8){
            seterror("Password must at least contain 8 characters");
            return;
        }
        if(!/[A-Z]/.test(password)){
            seterror("Password must at least contain a uppercase letter");
            return;
        }
        if(!/[!@#$%^&*(),.?":{}|<>]/.test(password)){
            seterror("Password must at least contain a Symbol");
            return;
        }
        try{

            await axios.post("/api/auth/code",{
                    email,password,name
            });

            navigate("/confirmation",{state:{fromsignup:true, email}})
        }catch(err:any){
            const message= err?.response?.data?.message || "Something went wrong";
            seterror(message);
        }
        
    }
    return(
        <div className="h-screen w-screen flex justify-center items-center bg-[#2d3250] text-white">
            
            <form   className="flex flex-col gap-4 px-15 py-10 bg-[#424769] rounded-2xl  items-center"
                    onSubmit={handlesignup} noValidate>
                
                 <h1 className="text-2xl font-semibold text-center">Create Account</h1>
                 
                <div className="flex flex-col gap-1 text-xl font-semibold">
                    <label htmlFor="email"> Email </label>
                    <input  type="email"
                            placeholder="example@gmail.com"
                             id="email" 
                             className="border border-blue-300 rounded-md focus:outline-blue-400 p-2" 
                             value={email} onChange={(e)=>{setemail(e.target.value); seterror("")}}/>
                </div>

                <div className="flex flex-col gap-1 text-xl font-semibold">
                    <label htmlFor="Name"> Name </label>
                    <input  type="text" 
                            id="Name" 
                            placeholder="John Doe"
                            className="border border-blue-300 rounded-md focus:outline-blue-400 p-2"
                            value={name} onChange={(e)=>{setname(e.target.value); seterror("")}} />
                </div>

                <div className="flex flex-col gap-1 text-xl font-semibold">
                    <label htmlFor="password"> Password </label>
                    <input  type="password" 
                            id="password" 
                            className="border border-blue-300 rounded-md focus:outline-blue-400 p-2"
                            value={password} onChange={(e)=>{setpassword(e.target.value); seterror("")}} />
                </div>
                
                <div className="h-5 text-center">
                    <p className={`text-red-400 text-sm transition-opacity duration-200 ${error ? "opacity-100" : "opacity-0"}`}>
                     {error || "placeholder"}
                    </p>
                </div>

                <button type="submit" className="px-5 py-2 bg-[#ffb17a] rounded-md mt-3 cursor-pointer hover:bg-[#e79357] text-xl">Signup</button>

                <h1>Already have an account? 
                    <span   className="text-blue-300 cursor-pointer ml-1 hover:underline"
                            onClick={()=>navigate("/login")}>
                        Login
                    </span>
                </h1>
                

            </form>

        </div>
    )
}