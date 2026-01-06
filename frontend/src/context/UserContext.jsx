import React, { useEffect, useState } from "react";
import { createContext } from "react";
import axios from "axios";
export const userDataContext = createContext();
function UserContext({ children }) {
  const serverurl = "http://localhost:4000";
  const [userData, setUserData] = useState(null);
  const [frontendimg, setfrontendimg] = useState(null);
  const [backendimg, setbackendimg] = useState(null);
  const [selectedimg, setselecteimg] = useState(null);

  const handleCurrentUser = async () => {
    try {
      const result = await axios.get(`${serverurl}/api/user/current`, {
        withCredentials: true,
      });
      setUserData(result.data);
      console.log(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getgeminiresponse=async(command)=>{
    try {
      console.log("sending command:" , command)
      const result=await axios.post(`${serverurl}/api/user/asktoassistant`,{command},{withCredentials:true});
      return result.data
    } catch (error) {
   console.log(error)   
    }}

  useEffect(() => {
    handleCurrentUser();
  }, []);

  const value = {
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
    getgeminiresponse
  };
  return (
    <div>
      <userDataContext.Provider value={value}>
        {children}
      </userDataContext.Provider>
    </div>
  );
}

export default UserContext;
