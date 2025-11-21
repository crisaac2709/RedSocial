import express from "express"
import morgan from "morgan"
import cors from "cors"
import { conectarDB } from "./config/db.js"

import authRoutes from "./routes/user.routes.js"
import postRoutes from "./routes/post.routes.js"
import chatRoutes from "./routes/chat.routes.js"
import messageRoutes from "./routes/message.routes.js"

const app = express()

app.use(express.json())
app.use(morgan("dev"))
app.use(cors())

// Conectar base de datos
conectarDB()

//Rutas
app.use('/user', authRoutes)
app.use('/post', postRoutes)
app.use('/chat', chatRoutes)
app.use('/message', messageRoutes)

export default app
