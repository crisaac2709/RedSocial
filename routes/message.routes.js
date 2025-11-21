import { Router } from "express";
import { authRequerido } from "../middlewares/auth.middleware.js";
import {
    getMessagesOfChat,
    sendMessage,
    deleteMessage
} from "../controllers/message.controller.js";

const router = Router();

// Obtener mensajes del chat
router.get("/:chatId", authRequerido, getMessagesOfChat);

// Enviar mensaje
router.post("/:chatId", authRequerido, sendMessage);

// Eliminar mensaje
router.delete("/delete/:messageId", authRequerido, deleteMessage);

export default router;
