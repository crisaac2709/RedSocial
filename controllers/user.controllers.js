import User from "../models/User.js"
import { createToken } from "../utils/jwt.js"

// ==================== REGISTRO ====================

export const registro = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validar datos
        if (!username || !email || !password) {
            return res.status(400).json({ msg: "Faltan datos" });
        }

        // Verificar si existe email o username
        const existeEmail = await User.findOne({email})
        if (existeEmail) return res.status(400).json({ msg: "Email ya registrado" });

        const existeUsername = await User.findOne({ username })
        if (existeUsername) return res.status(400).json({ msg: "Username ya está en uso" });

        // Encriptar password con el método estático
        const passwordHasheada = await User.encriptarPassword(password);

        const nuevoUsuario = await User.create({
            username,
            email,
            password: passwordHasheada
        });

        return res.status(201).json({
            msg: "Usuario registrado",
            user: {
                id: nuevoUsuario._id,
                username: nuevoUsuario.username,
                email: nuevoUsuario.email,
            }
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: "Error en servidor" });
    }
}


// ==================== LOGIN ====================
export const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Obtener usuario + password
        const user = await User.findOne({username}).select("+password")
        if (!user) return res.status(400).json({ msg: "Credenciales incorrectas" });

        // Comparar password con método estático
        const esCorrecta = await User.compararPasswords(password, user.password);
        if (!esCorrecta) {
            return res.status(400).json({ msg: "Credenciales incorrectas" });
        }

        // Crear token
        const token = createToken(user._id);

        return res.json({
            msg: "Login correcto",
            token: token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                avatar: user.avatar,
                bio: user.bio,
            }
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: "Error en servidor" });
    }
};


// ==================== GET PROFILE ====================
export const getProfile = async (req, res) => {
    try {
        const userId = req.user.id

        const user = await User.findById(userId)
            .populate("followers", "username avatar")
            .populate("following", "username avatar")
        if (!user) return res.status(404).json({ msg: "Usuario no encontrado" });

        return res.json(user);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: "Error en servidor" });
    }
};


// ==================== GET USER BY ID ====================
export const getUserById = async (req, res) => {
    try {
        const {userId} = req.params

        const user = await User.findById(userId).populate("followers", "username")
        if (!user) return res.status(404).json({ msg: "Usuario no encontrado" });

        return res.json(user);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: "Error en servidor" });
    }
}


// ==================== FOLLOW ====================
export const followUser = async (req, res) => {
    try {
        const {idUserToFollow} = req.params
        const userId = req.user.id

        const userSelf = await User.findById(userId)
        const result = await userSelf.followSomeone(idUserToFollow)

        res.status(200).json({msg: result ? "Siguiendo usuario" : "Ya sigues a ese usuario"})

    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: error.message });
    }
}


// ==================== UNFOLLOW ====================
export const unfollowUser = async (req, res) => {
    try {
        const userId = req.user.id
        const {idUserToUnfollow} = req.params

        const userSelf = await User.findById(userId)
        const result = await userSelf.stopFollowing(idUserToUnfollow)

        res.status(200).json({msg: result ? "Dejaste de seguir" : "No lo seguias"})


    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: error.message });
    }
}