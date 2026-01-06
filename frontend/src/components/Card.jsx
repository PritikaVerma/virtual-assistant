import React, { useContext } from "react";

function Card({ image }) {
    const {serverurl,
        userData,
        setUserData,
        handleCurrentUser,
        frontendimg,
        setfrontendimg,
        backendimg,
        setbackendimg,
        selectedimg,
        setselecteimg}=useContext(userDataContext) 
    
  return (
    <div className={`w-[80px] h-[160px] lg:w-[130px] lg:h-[250px]
     bg-[#030326] border-2 border-[#0000ff33] rounded-2xl
      overflow-hidden hover:shadow-2xl hover:shadow-blue-950
       hover:border-4 hover:border-white ${selectedimg==image?"border-4 border-white shadow-2xl shadow-blue-950":null}`}
        onClick={()=>{
            setselecteimg(image)
              setbackendimg(null)
             setfrontendimg(null)
            }}>
      <img src={image} className="h-full object-cover" alt="" />
    </div>
  );
}
import { userDataContext } from "../context/userContext";

export default Card;
