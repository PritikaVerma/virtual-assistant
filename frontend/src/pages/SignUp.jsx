import React from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import bg from "../assets/authBg.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/userContext";
import { useContext } from "react";
import axios from "axios";
function SignUp() {
  const [showpassword, setshowPassword] = useState(false);
const navigate=useNavigate();
const [name,setname]=useState("")
const [email,setemail]=useState("")
const [password,setpassword]=useState("")
const {serverurl,userData,setUserData}=useContext(userDataContext)
const[error,setError]=useState()
const[loading,setloading]=useState(false)
const handleSignUp=async(e)=>{
    e.preventDefault()
   setError("")
   setloading(true)
    try {
    let result=await axios.post(`${serverurl}/api/auth/signup`,{
name,email,password
    },{withCredentials:true})
    setUserData(result.data)
    setloading(false)
    navigate("/customize")
    
} catch (error) {
    console.log("error found",error)
    setUserData(null)
    setError(error.response.data.message)
}

}
  return (
    <div
      className="w-full h-[100vh] bg-cover flex justify-center items-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form className="w-[90%] h-[550px] max-w-[500px] bg-[#00000052] backdrop-blur shadow-lg shadow-black flex flex-col items-center justify-center gap-[20px] px-[20px]" onSubmit={handleSignUp}>
        <h1 className="text-white text-[30px] font-semibold mb-[30px]">
          Register to <span className="text-blue-400">Virtual Assistant</span>
        </h1>
        <input
          type="text"
          placeholder="enter your name "
          className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[20px] rounded-full text-18px"
           required onChange={(e)=>setname(e.target.value)}
           value={name}
       
          />
        <input
          type="email"
          placeholder="Email "
          className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[20px] rounded-full text-18px"
         required onChange={(e)=>setemail(e.target.value)}
           value={email}
          />
        <div className="w-full h-[60px] border-2 border-white bg-transparent text-white rounded-full text-[18px] relative">
          <input
            type={showpassword ? "text" : "password"}
            placeholder="Password "
            className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[20px] rounded-full text-18px"
           required onChange={(e)=>setpassword(e.target.value)}
           value={password}
            />
          {!showpassword && (
            <FaEye
              className="absolute top-[18px] right-[20px] w-[25px] h-[25px] text-[white] cursor-pointer"
              onClick={() => setshowPassword(true)}
            />
          )}

          {showpassword && (
            <FaEyeSlash
              className="absolute top-[18px] right-[20px] w-[25px] h-[25px] text-[white] cursor-pointer"
              onClick={() => setshowPassword(false)}
            />
          )}
        </div>
{error && <p className="text-red-500 text-17px">
   *{error}
    </p>} 
  <button className="min-w-[150px] h-[60px] mt-[30px] text-black font-semibold text-[19px] bg-white rounded-full" disabled={loading}>
 {loading?"loading....":"Sign Up"}
  </button>
<p className="text-white text-[18px] cursor-pointer " onClick={()=>navigate("/signin")}>Already have an account ? <span className="text-blue-400">SignIn</span></p>



      </form>
    </div>
  );
}

export default SignUp;
