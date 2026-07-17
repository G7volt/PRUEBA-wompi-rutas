import bcrypt from "bcryptjs"
import jsonwebtoken from "jsonwebtoken"

import { config } from "../../config.js";
import administradorModel from "../models/administradorModel.js";

const logInAdminController = {};

logInAdminController.logIn = async (req, res) => {
    try {

        const {email, password} = req.body;

        const userFound = await administradorModel.findOne({email});

        if (!userFound) {
            return res.status(404).json({message: "Este correo no esta registrado"})
        }

        if (userFound.timeOut && userFound.timeOut > Date.now()) {
            return res.status(403).json({message: "Esta cuenta esta bloqueada intentalo mas tarde"})
        }

        const isMatch = bcrypt.compare(password, userFound.password);

        if (!isMatch) {
            userFound.loginAttempts = (userFound.loginAttempts || 0) + 1;

            if(userFound.loginAttempts >= 5){
                userFound.timeOut = Date.now() + 15 * 60 * 1000
                userFound.loginAttempts = 0;

                await userFound.save();
                return res.status(403).json({message: "Cuenta bloqueada"})
            }

            await userFound.save();

            return res.status(403).json({message: "Contraseña incorrecta"})
        }

        userFound.loginAttempts = 0;
        userFound.timeOut = null;
        await userFound.save();

        const token = jsonwebtoken.sign(
            {id: userFound._id, userType: "Administrador"},
            config.JWT.secret,
            {expiresIn: "30d"}
        )

        //Guardamos el token en una cookie
        res.cookie("tokenRegistroCookie", token);
        
        return res.status(200).json({message: "Inicio de sesion exitoso"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"});
    }
}

export default logInAdminController;