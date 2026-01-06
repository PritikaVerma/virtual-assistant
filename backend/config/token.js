import jwt from 'jsonwebtoken';
const genToken=async(userId)=>{
   try {
    const token=jwt.sign({userId},process.env.jwt_secret,{expiresIn:"10d"})
return token;

   } catch (error) {
    console.log("token generation failed",error);
   } 


}
export default genToken;