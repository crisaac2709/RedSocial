import jwt from "jsonwebtoken";
import dotenv from "dotenv"

dotenv.config()

export const authRequerido = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1]

        const decodificado = jwt.verify(token, process.env.JWT_SECRET)
        req.user = {id: decodificado.id}

        next()
    } catch (error) {
        console.error(error);
        return res.status(401).json({ msg: "Token inválido" });
    }
}