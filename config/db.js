import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

const MONGO_URI = process.env.MONGO_URI

export const conectarDB = async () => {
    try {
        await mongoose.connect(MONGO_URI)
        console.log(`Base de datos MongoDB conectada`);
    } catch(error) {
        console.error(`Se fue al carajo todo ${error}`)
        process.exit(1)
    }
}

