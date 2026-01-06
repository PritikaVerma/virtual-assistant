import express from 'express';
import { login, logout, signup,signin } from '../controller/auth.controller.js';
const authRouter=express.Router();

authRouter.post("/signup",signup)  //controller function signup already written so we can access it directly like wht result will come when we go to signup page
authRouter.post("/signin",signin)  //controller function signup already written so we can access it directly like wht result will come when we go to signup page

authRouter.post("/login",login)// similar as above
authRouter.get("/logout",logout)



export default authRouter