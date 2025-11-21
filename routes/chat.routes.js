import { Router } from "express";
import { authRequerido } from "../middlewares/auth.middleware.js";
import { 
    getOrCreateChat,
    getChatsOfUser,
    getChatDetails
} from "../controllers/chat.controller.js";

const router = Router();

// Obtener o crear chat con otro usuario
router.post("/create_or_get/:otherUserId", authRequerido, getOrCreateChat);

// Chats del usuario
router.get("/my_chats", authRequerido, getChatsOfUser);

// Detalles de un chat
router.get("/details/:chatId", authRequerido, getChatDetails);

export default router;
