import express from "express";
import { adminOnly } from "../middlewares/adminOnly.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { totalPosts, totalUsers } from "../controllers/adminController.js";

const adminRouter = express.Router()

adminRouter.get('/totalUsers',authMiddleware,adminOnly,totalUsers)
adminRouter.get('/totalPosts',authMiddleware,adminOnly,totalPosts)

export default adminRouter