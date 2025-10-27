import express  from "express";
import { loginUser } from "../controllers/user";

//create a router

const router=express.Router();

router.post("/login",loginUser);
export default router;