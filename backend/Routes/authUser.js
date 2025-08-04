import express from "express";
import { userRegister } from "../RoutController/userRoutController.js";
import { userLogin } from "../RoutController/userRoutController.js";
import { userLogout } from "../RoutController/userRoutController.js";

const router = express.Router();

router.post("/register", userRegister);
router.post("/login",userLogin);
router.post("/logout",userLogout);



export default router;
