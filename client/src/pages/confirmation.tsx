import { useLocation, Navigate,useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import axios from "axios";
export default function Confirmationpage() {
    const location = useLocation();

    const navigate=useNavigate();

    const [error, seterror]=useState("")

    if (!location.state?.fromsignup) {
        return <Navigate to="/" />;
    }

    const email = location.state.email;

    const [otp, setOtp] = useState(["", "", "", ""]);
    const inputs = useRef<(HTMLInputElement | null)[]>([]);

    const handleChange = (value: string, index: number) => {
        if (!/^\d?$/.test(value)) return; // only digits
        seterror("");
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // move forward
        if (value && index < 3) {
        inputs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
        // go back on backspace
        if (e.key === "Backspace" && !otp[index] && index > 0) {
        inputs.current[index - 1]?.focus();
        }
    };

    const handlesubmission=async()=>{
        try{
            const finalOtp = otp.join("");
            await axios.post("/api/auth/verify",{
            otp:finalOtp,email
            })
            navigate("/home");
        }catch(err:any){
            console.log(err);
            const message= err?.response?.data?.message || "Something went wrong";
            seterror(message);
        }
    }

    return (
        <div className="h-screen w-screen flex flex-col justify-center items-center bg-[#2d3250] text-white ">
        
        <h1 className="text-2xl mb-4">Enter OTP</h1>
        <p className="mb-6 text-sm text-gray-300">Send to Your email</p>

        <div className="flex flex-col gap-5">
            <div className="flex gap-3">
                {otp.map((digit, index) => (
                <input
                    key={index}
                    type="text"
                    maxLength={1}
                    value={digit}
                    ref={(el) => {inputs.current[index] = el;}}
                    onChange={(e) => handleChange(e.target.value, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="w-12 h-12 text-center text-xl rounded-md bg-[#424769] border border-blue-300 focus:outline-blue-400"
                />
                ))}
            </div>

            <button type="submit" className="px-5 py-2 bg-[#ffb17a] text-2xl text-stone-950 rounded-md mt-3 cursor-pointer hover:bg-[#e79357] " onClick={handlesubmission}>Submit</button>
        </div>
        
        <div className="h-5 text-center">
            {error && (
             <p className="text-red-400 text-sm">{error}</p>
            )}
        </div>
        
        </div>
    );
    }