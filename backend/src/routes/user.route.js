import { Router } from "express";
import {
  loginUser,
  logoutUser,
  registerUser,
} from "../controllers/user.controller.js";

const router = Router(); // create a router instance

router.route("/register").post(registerUser); // POST /api/v1/users/register
router.route("/login").post(loginUser); // POST /api/v1/users/login
router.route("/logout").post(logoutUser); // POST /api/v1/users/logout

export default router;
