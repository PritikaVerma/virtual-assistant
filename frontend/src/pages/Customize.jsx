import React, { useContext, useRef, useState } from "react";
import Card from "../components/Card";
import image1 from "../assets/image1.png";
import image2 from "../assets/newnew.jpeg";
import image3 from "../assets/image3.avif";
import image4 from "../assets/image4.png";
import image5 from "../assets/image5.png";
import image8 from "../assets/image8.jpg";
import image7 from "../assets/image7.jpeg";
import { IoMdArrowRoundBack } from "react-icons/io";

import { BiSolidImageAdd } from "react-icons/bi";
import { userDataContext } from "../context/userContext";
import { useNavigate } from "react-router-dom";
function Customize() {
  const {
    serverurl,
    userData,
    setUserData,
    handleCurrentUser,
    frontendimg,
    setfrontendimg,
    backendimg,
    setbackendimg,
    selectedimg,
    setselecteimg,
  } = useContext(userDataContext);
 const Navigate=useNavigate()
  const inputImage = useRef();

  const handleimage = (e) => {
    const file = e.target.files[0];
    setbackendimg(file);
    setfrontendimg(URL.createObjectURL(file));
  };

  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#020236] flex justify-center items-center flex-col ">
      <IoMdArrowRoundBack className='absolute top-[30px] left-[30px] text-white w-[25px] h-[25px]' onClick={()=>Navigate("/")} />
     
    <h1 className="text-white text-[30px] text-center mb-[30px]">
        Select Your <span className="text-blue-400"> Assistant Image</span>
      </h1>
      <div className="w-[90%] max-w-[900px] flex justify-center items-center flex-wrap gap-[20px]">
        <Card image={image1} />
        <Card image={image2} />
        <Card image={image3} />
        <Card image={image4} />
        <Card image={image5} />
        <Card image={image8} />
        <Card image={image7} />

        <div
          className={`w-[80px] h-[160px] lg:w-[130px] lg:h-[250px] bg-[#030326] 
          border-2 border-[#0000ff33] rounded-2xl overflow-hidden
            hover:shadow-2xl hover:shadow-blue-950 hover:border-4 hover:border-white
              flex items-center justify-center ${selectedimg==inputImage ? "border-4 border-white shadow-2xl shadow-blue-950":null}`} 
          onClick={() => {inputImage.current.click()
              setselecteimg("input")




          }}
        >
          {!frontendimg && (
            <BiSolidImageAdd className="text-white w-[25px] h-[25px]" />
          )}
          {frontendimg && (
            <img src={frontendimg} className="h-[full] object-cover" />
          )}
        </div>

        <input
          type="file"
          accept="image/*"
          ref={inputImage}
          hidden
          onChange={handleimage}
        ></input>
      </div>

      {selectedimg &&  <button className="min-w-[150px] h-[60px] mt-[30px] text-black font-semibold text-[19px] cursor-pointer bg-white rounded-full" onClick={()=>Navigate("/customize2")}>
        Next
      </button>
    }
       </div>
  );
}

export default Customize;
