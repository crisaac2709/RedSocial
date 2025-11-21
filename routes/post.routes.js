import { Router } from "express";
import {
    createPost,
    getPost,
    deletePost,
    getFeed,
    getPostsFromUser,
    searchPosts,
    getTrending,
    toggleLike,
    addComment,
    removeComment
} from "../controllers/post.controller.js";
import { authRequerido } from "../middlewares/auth.middleware.js";

const router = Router();

// Crear post
router.post("/", authRequerido, createPost);

// Obtener un post
router.get("/:postId", authRequerido, getPost);

// Eliminar un post
router.delete("/:postId", authRequerido, deletePost);

// Feed (posts de los que sigo + los míos)
router.get("/feed/me", authRequerido, getFeed);

// Obtener posts de un usuario (perfil)
router.get("/user/:userId", authRequerido, getPostsFromUser);

// Buscar posts por texto
router.get("/search", authRequerido, searchPosts);

// Trending
router.get("/trending", authRequerido, getTrending);

// Like / Unlike
router.patch("/:postId/like", authRequerido, toggleLike);

// Agregar comentario
router.post("/:postId/comment", authRequerido, addComment);

// Eliminar comentario
router.delete("/:postId/comment/:commentId", authRequerido, removeComment);

export default router;
