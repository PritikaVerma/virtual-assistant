import express from 'express';
import { askToAssistant, getcurrentuser, updateAssistant } from '../controller/user.controllers.js';
import isAuth from "../middleware/isAuth.js"
import  upload from "../middleware/multer.js";

const userRouter=express.Router();

userRouter.get("/current",isAuth,getcurrentuser)
userRouter.post("/update",isAuth,upload.single("assistantImg"),updateAssistant)
userRouter.post("/asktoassistant",isAuth,askToAssistant)


export default userRouter