import mongoose, { Query } from "mongoose";
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        unique: true
    }, 
    email: {
        type: String,
        unique: true,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        trim: true,
        select: false,
    },
    avatar: {
        type: String, // URL de cloudinary
        default: ""
    },
    bio: {
        type: String,
        default: ""
    },
    followers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    following: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }]
}, { timestamps: true })

// Métodos estáticos
userSchema.statics.encriptarPassword = async (password) => {
    const passwordHasheada = await bcrypt.hash(password, 10)
    return passwordHasheada
}

userSchema.statics.compararPasswords = async (password, passwordReceived) => {
    return await bcrypt.compare(password, passwordReceived)
}

// Método de instancia
userSchema.methods.countFollowers = async function() {
    return await this.followers.length
}

userSchema.methods.countFollowing = async function() {
    return await this.following.length
}

userSchema.methods.isFollowing = async function(userId) {
    return await this.following.includes(userId)
} 

userSchema.methods.isFollowedBy = async function(userId) {
    return await this.followers.includes(userId)
}

// Seguir a alguien
userSchema.methods.followSomeone = async function(userToFollowId) {
    if (this._id.toString() === userToFollowId.toString()) {
        throw new Error("No puedes seguirte a ti mismo")
    }

    if (this.following.includes(userToFollowId)) {
        return false
    }

    this.following.push(userToFollowId)
    await this.save()

    const usuarioSeguido = await this.model("User").findById(userToFollowId)
    usuarioSeguido.followers.push(this._id)
    await usuarioSeguido.save()

    return true

}


// Dejar de seguir
userSchema.methods.stopFollowing = async function(userToUnfollowingId) {
    if (this._id.toString() === userToUnfollowingId.toString()) {
        throw new Error("No puedes eliminarte a ti mismo")
    }

    if (! this.following.includes(userToUnfollowingId)) {
        return false
    }
    // Recorro la lista de ID's para remover al que dejare de seguir
    this.following = this.following.filter(id => id.toString() !== userToUnfollowingId.toString())
    await this.save()

    // Ahora debo eliminarme de la lista de seguidores del que deje de seguir
    const usuarioDejarDeSeguir = await this.model("User").findById(userToUnfollowingId)
    usuarioDejarDeSeguir.followers = usuarioDejarDeSeguir.followers.filter(id => id.toString() != this._id.toString())
    await usuarioDejarDeSeguir.save()

    return true
}

export default mongoose.model("User", userSchema)