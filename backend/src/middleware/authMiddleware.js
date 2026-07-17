import jsonwebtoken from "jsonwebtoken";
import config from "../../config.js"

export const validateAuthCookie=(allowedTypes = []) => {
    return (req, res, next) => {
        try {
            const {authCookie} = req.cookies;

            if(!authCookie){
                return res.status(403).json({message: "No cookie encontrada, auth requerido"})
            }

            const decoded = jsonwebtoken.verify(authCookie, config.JWT.secret);

            if(!allowedTypes.includes(decoded.usersType)){
                return res.status(401).json({message: "Acceso No permitido"})
            }
            next()
        } catch (error) {
            console.log("error" + error)
            return res.status(500).json({message: "Internal server error"});
        }
    }
}

return validateAuthCookie;