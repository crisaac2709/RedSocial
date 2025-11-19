import express from "express"
import morgan from "morgan"
import cors from "cors"
import { conectarDB } from "./config/db.js"

import authRoutes from "./routes/user.routes.js"

const app = express()

app.use(express.json())
app.use(morgan("dev"))
app.use(cors())

// Conectar base de datos
conectarDB()


//Rutas
app.use('/user', authRoutes)

export default app
