import mongoose from "mongoose"

const commentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    comentario: {
        type: String,
        required: true
    },
    fecha: {
        type: Date,
        default: Date.now,
    }
})


const postSchema = new mongoose.Schema({
    autor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    texto: {
        type: String,
        default: ""
    },
    imagen: {
        type: String, 
        default: ""
    },
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }],
    comments : [commentSchema]
}, { timestamps: true })

// Métodos estáticos
postSchema.statics.getFeedForUser = async function(userId) {
    const user = await mongoose.model("User").findById(userId)

    const followingIds = user.following

    const postsAllAndMe = await this.find({
        autor: { $in: [...followingIds, userId] }
    })
    .populate("autor", "username avatar")
    .populate("comments.user", "username avatar")
    .sort({ createdAt: -1 })

    return postsAllAndMe
}

postSchema.statics.getPostsByUser = async function(userId) {
    const posts = await this.find({ autor: userId })
    .populate("autor", "username avatar")
    .sort({ createdAt: -1 })

    return posts
}

postSchema.statics.searchPosts = async function(query) {
    const postsfind = await this.find({
        texto: {$regex: query, $options: "i"}
    })
    .populate("autor", "username avatar")
    .sort({ createdAt: -1 })

    return postsfind
}   

postSchema.statics.trending = async function() {
    const since = new Date()
    since.setDate(desde.getDate() - 1)

    const postLast24Hours = await this.find({
        createdAt: { $gte : since }
    })
    .populate("autor", "username avatar")
    .sort({ likes : -1 })
    .limit(20)

    return postLast24Hours
}

postSchema.statics.getCommentsOfPost = async function(postId) {
    const post = await this.findById(postId).populate("comments.user", "username avatar")

    return post ? post.comments : []
}

// Métodos de instancia
postSchema.methods.toggleLike = async function (userId) {
    const alreadyLike = this.likes.includes(userId)

    if (alreadyLike) {
        this.likes = this.likes.filter(id => id.toString() !== userId.toString())
    } else {
        this.likes.push(userId)
    }

    await this.save()
    return !alreadyLike
}

postSchema.methods.addComment = async function(userId, texto) {
    await this.comments.push({
        user: userId,
        comentario: texto
    })

    await this.save()
    return this.comments[this.comments.length - 1]
}


postSchema.methods.removeComment = async function(commentId, userId) {
    const comment = await this.comments.id(commentId)

    if (!comment) return false

    if (comment.user.toString() !== userId.toString()) {
        return false
    }

    comment.remove()
    await this.save()

    return true
}

postSchema.methods.countLikes = function() {
    return this.likes.length
}

postSchema.methods.countComments = function() {
    return this.comments.length;
};

postSchema.methods.isLikedBy = function(userId) {
    return this.likes.includes(userId);
};


export default mongoose.model("Post", postSchema)