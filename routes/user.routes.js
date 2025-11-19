import { Router } from "express";
import {login, registro, getProfile, getUserById, followUser, unfollowUser} from "../controllers/user.controllers.js"
import { authRequerido } from "../middlewares/auth.middleware.js";

const router = Router()
router.post('/registro', registro)
router.post('/login', login)
router.get('/profile', authRequerido, getProfile)
router.get('/get_user/:userId', authRequerido, getUserById)
router.patch('/follow/:idUserToFollow', authRequerido, followUser)
router.patch('/unfollow/:idUserToUnfollow', authRequerido, unfollowUser)

export default router