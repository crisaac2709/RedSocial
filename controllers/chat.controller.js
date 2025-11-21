import Chat from "../models/Chat.js"
import Message from "../models/Message.js"

// ====================== CREAR / OBTENER CHAT ENTRE 2 USUARIOS ======================
export const getOrCreateChat = async (req, res) => {
    try {
        const userId = req.user.id
        const {otherUserId} = req.params

        const chat = await Chat.findOrCreateChat(userId, otherUserId)

        return res.json(chat)

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creando/obteniendo chat" });
    }
}

// ====================== OBTENER TODOS LOS CHATS DEL USUARIO ======================
export const getChatsOfUser = async (req, res) => {
    try {
        const userId = req.user.id
        const allChats = await Chat.getChatsOfUser(userId)

        res.json(allChats)
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error obteniendo chats" });
    }
}

// ====================== OBTENER DETALLES DE UN CHAT ======================
export const getChatDetails = async (req, res) => {
    try {
        const {chatId} = req.params

        const chat = await Chat.getChatDetails(chatId)

        if (!chat) return res.status(404).json({ message: "Chat no encontrado" })

        res.json(chat)

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error obteniendo detalles del chat" });
    }
}