import mongoose from "mongoose"

const chatSchema = new mongoose.Schema({
    miembros: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    ultimoMensaje: {
        type: String,
        default: ''
    }
}, { timestamps:true })

// METODOS DE INSTANCIA

// Traer todos los mensajes del chat
chatSchema.methods.getMessages = async function() {
    const messages = await mongoose.model("Message")
        .find({chatId:this._id})
        .populate("remitente", "username avatar")
        .sort({createdAt:1})

    return messages
}

// Añadir mensaje al chat
chatSchema.methods.addMessage = async function(userId, texto) {
    const Message = mongoose.model("Message")

    const messageCreate = await Message.create({
        chatId: this._id,
        remitente: userId,
        texto
    })

    this.ultimoMensaje = texto
    await this.save()

    return messageCreate
}

// ¿Este usuario pertenece al chat?
chatSchema.methods.isMember = async function(userId) {
    return await this.miembros.includes(userId)
}

// Obtener el otro user (para chat 1 a 1)
chatSchema.methods.otherUser = async function(myUserId) {
    const userFound = await this.miembros.find(id => id.toString() !== myUserId.toString())
    return userFound
}


// METODOS STATICOS

// Buscar chat entre dos usuarios o crearlo
chatSchema.statics.findOrCreateChat = async function(user1, user2) {
    let chat = await this.findOne({
        miembros: { $all: [user1, user2] }
    })

    if (!chat) {
        chat = await this.create({ miembros: [user1, user2] })
    }

    return chat
}

// Chats del usuario
chatSchema.statics.getChatsOfUser = async function(userId) {
    const chats = await this.find({ miembros: userId})
        .populate("miembros", "username avatar")
        .sort({ updatedAt: -1 })

    return chats
}

// Detalles de un solo chat
chatSchema.statics.getChatDetails = async function(chatId) {
    const chat = await this.findById(chatId)
        .populate("miembros", "username avatar")

    return chat
}

export default mongoose.model("Chat", chatSchema)