import mongoose from "mongoose"

const messageSchema = new mongoose.Schema({
    chatId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Chat",
        required: true
    },
    remitente: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    texto: {
        type: String,
        required: true
    }
}, { timestamps:true })


// ========== MÉTODOS DE INSTANCIA ==========
messageSchema.methods.isSender = async function(userId) {
    return await this.remitente.toString() === userId.toString()
}


// ========== MÉTODOS ESTÁTICOS ==========
// Traer mensajes del chat
messageSchema.statics.getMessagesFromChat = async function(chatId) {
    const messages = await this.find({ chatId })
        .populate("remitente", "username avatar")
        .sort({ createdAt: 1 })

    return messages
}

// Eliminar un mensaje si eres el remitente
messageSchema.statics.deleteMessage = async function(userId, messageId) {
    const message = await this.findById(messageId)
    if (!message) return false

    if (message.remitente.toString() !== userId.toString()) {
        return false
    }

    await message.deleteOne()
    return true
}

// Últimos N mensajes
messageSchema.statics.lastMessages = async function(chatId, limite) {
    const lastMessages = await this.find({ chatId })
        .populate("remitente", "username avatar")
        .sort({ createdAt: -1 })
        .limit(limite)

    return lastMessages
}

export default mongoose.model("Message", messageSchema)