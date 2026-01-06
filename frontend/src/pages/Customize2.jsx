import React, { useContext, useState } from 'react'
import axios from "axios";
import { userDataContext } from '../context/userContext';
import { IoMdArrowRoundBack } from "react-icons/io";
import { Navigate, useNavigate } from 'react-router-dom';

function Customize2() {
  const { userData, backendimg, selectedimg, serverurl, setUserData } = useContext(userDataContext);
  
  const [assistName, setAssistname] = useState(userData?.assistantName || "");
  const [loading, setLoading] = useState(false);
const navigate=useNavigate()
  const handleUpdateAssistant = async () => {

    try {
      setLoading(true);

      let formData = new FormData();
      formData.append("assistantName", assistName);

      // If backendimg is a FILE
      if (backendimg instanceof File) {
        formData.append("assistantImg", backendimg);
      } 
      else {
        formData.append("imageUrl", selectedimg);
      }

      const result = await axios.post(
        `${serverurl}/api/user/update`,
        formData,
        { withCredentials: true }
      );

      setUserData(result.data);
     navigate("/")
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-black to-[#020236] flex justify-center items-center flex-col">
      
      <IoMdArrowRoundBack className='absolute top-[30px] left-[30px] text-white w-[25px] h-[25px]' onClick={()=>navigate("/customize")} />

      <h1 className='text-white text-[30px] text-center mb-[30px]'>
        Enter Your <span className='text-blue-400'>Assistant Name</span>
      </h1>

      <input
        type="text"
        placeholder="Eg: Jarvis"
        className="w-full max-w-[600px] h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[20px] rounded-full"
        required
        onChange={(e) => setAssistname(e.target.value)}
        value={assistName}
      />

      {assistName && (
        <button
          className="min-w-[300px] h-[60px] mt-[30px] text-black font-semibold text-[19px] bg-white rounded-full"
          disabled={loading}
          onClick={handleUpdateAssistant}
        >
          {loading ? "loading..." : "Finally Create Your Assistant"}
        </button>
      )}
    </div>
  );
}

export default Customize2;
