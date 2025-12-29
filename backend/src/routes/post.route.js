import { Router } from "express";
import { createPost } from "../controllers/post.controller.js";

const router = Router(); // create a router instance
router.route("/create").post(createPost); // POST /api/v1/posts/create

export default router;
