import Post from "../models/Post.js"
import User from "../models/User.js"

// ==================== CREAR POST ====================
export const createPost = async(req, res) => {
    try {
        const userId = req.user.id
        const {texto, imagen} = req.body

        const nuevoPost = await Post.create({
            autor: userId,
            texto,
            imagen
        })

        res.status(201).json({
            message: "Post creado correctamente",
            post: nuevoPost
        })

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al crear el post" });
    }
}

// ==================== OBTENER UN POST ====================
export const getPost = async (req, res) => {
    try {
        const { postId } = req.params
        const post = await Post.findById(postId)
            .populate("autor", "username avatar")
            .populate("comments.user", "username avatar")

        if (!post) return res.status(404).json({ message: "Post no encontrado" });

        res.json(post);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al obtener el post" });
    }
}

// ==================== ELIMINAR POST ====================
export const deletePost = async (req, res) => {
    try {
        const userId = req.user.id
        const {postId} = req.params
        
        const post = await Post.findById(postId)
        if (!post) return res.status(404).json({ message: "Post no encontrado" });

        if (post.autor.toString() !== userId.toString()) {
            return res.status(403).json({ message: "No puedes eliminar este post" });
        }

        await post.deleteOne()

        res.json({message: "Post eliminado correctamente"})

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al eliminar el post" });
    }
}

// ==================== AÑADIR COMENTARIO A POST ====================
export const addComment = async(req, res) => {
    try {
        const userId = req.user.id
        const {postId} = req.params
        const {texto} = req.body

        const post = await Post.findById(postId)
        if (!post) return res.status(404).json({ message: "Post no encontrado" });

        const nuevoComentario = await post.addComment(userId, texto)
        res.json({
            nuevoComentario,
            message: "Comentario añadido correctamente"
        })
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al añadir comentario al post" });
    }
}

// ==================== ELIMINAR UN COMENTARIO ====================
export const removeComment = async (req, res) => {
    try {
        const {postId, commentId} = req.params
        const userId = req.user.id

        const post = await Post.findById(postId)
        if (!post) return res.status(404).json({ message: "Post no encontrado" });

        const result = await post.removeComment(commentId, userId)

        if (!result) {
            return res.status(400).json({
                message: "No puedes eliminar este comentario"
            });
        }

        res.json({ message: "Comentario Eliminado" })

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al eliminar comentario" });
    }
}



// ==================== FEED ====================
export const getFeed = async(req, res) => {
    try {
        const userId = req.user.id
        const postsFeed = await Post.getFeedForUser(userId)

        res.json(postsFeed)
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error obteniendo el feed" });
    }
}


// ==================== POSTS DE UN USUARIO ====================
export const getPostsFromUser = async (req, res) => {
    try {
        const {userId} = req.params

        const postsUser = await Post.getPostsByUser(userId)
        
        res.json(postsUser)

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error obteniendo posts del usuario" });
    }
}


// ==================== BUSCAR POSTS ====================
export const searchPosts = async (req, res) => {
    try {
        const {q} = req.query

        const posts = await Post.searchPosts(q)
        res.json(posts);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error buscando posts" });
    }
}

// ==================== TRENDING ====================
export const getTrending = async (req, res) => {
    try {
        const trending = await Post.trending();
        res.json(trending);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error obteniendo trending" });
    }
};


// ==================== LIKE / UNLIKE ====================
export const toggleLike = async (req, res) => {
    try {
        const {postId} = req.params
        const userId = req.user.id

        const post = await Post.findById(postId)
        if (!post) return res.status(404).json({message: "Post no encontrado"})

        const likeDone = await post.toggleLike(userId)
        const quantityLikes = post.likesCount

        res.json({
            message: likeDone ? "Like Agregado" : "Like eliminado",
            likesCount: quantityLikes
        })

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al dar like" });
    }
}