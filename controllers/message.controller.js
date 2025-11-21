import Message from "../models/Message.js"
import Chat from "../models/Chat.js"

// ====================== OBTENER MENSAJES DEL CHAT ======================
export const getMessagesOfChat = async (req, res) => {
    try {
        const {chatId} = req.params

        const messages = await Message.getMessagesFromChat(chatId)

        res.json(messages)

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error obteniendo mensajes" });
    }
}


// ====================== ENVIAR MENSAJE ======================
export const sendMessage = async (req, res) => {
    try {
        const userId = req.user.id
        const {chatId} = req.params
        const {texto} = req.body

        const chat = await Chat.findById(chatId)
        if (!chat) return res.status(404).json({message: "Chat no encontrado"})

        const message = await chat.addMessage(userId, texto)

        res.status(201).json({
            message: "Mensaje añadido correctamente",
            messageCreate
        })

    }  catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error enviando mensaje" });
    }
}


// ====================== ELIMINAR MENSAJE ======================
export const deleteMessage = async (req, res) => {
    try {
        const userId = req.user.id
        const {messageId} = req.params

        const result = await Message.deleteMessage(userId, messageId)

        if (!result) {
            return res.status(400).json({ message: "No puedes eliminar este mensaje" });
        }
        
        res.json({ message: "Mensaje eliminado" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error eliminando mensaje" });
    }
}