import { Router } from "express";
import { logincode,verifyotp,login } from "../controller/authcontroller";

const router=Router();

router.post("/code",logincode);
router.post("/verify",verifyotp);
router.post("/login", login);
export default router;