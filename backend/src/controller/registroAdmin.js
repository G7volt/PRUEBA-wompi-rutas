import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcrypt from "bcryptjs";
import cookieParser from "cookie-parser";

import administradorModel from "../models/administradorModel.js";

import { config } from "../../config.js";
import { text } from "stream/consumers";
import {error, info} from "console";

const registroAdminController = {};

registroAdminController.registrar = async (req, res) => {
    try {
        let { name, lastName, email, password, confirmPassword } = req.body;

        name = name?.trim();
        lastName = lastName?.trim();
        email = email?.trim();

        if (!name || !lastName || !email || !password || !confirmPassword) {
            return res.status(400).json({message: "Campos Incompletos"})
        }

        if(password != confirmPassword){
            return res.status(400).json({message: "Las contraseñas deben coincidir"})
        }

        const econtrarAdmin = await administradorModel.findOne({email});

        if (econtrarAdmin) {
            return res.status(400).json({message: "Este correo ya esta registrado como usuario"})
        }

        const contraseñaHash = await bcrypt.hash(password, 10);

        const nuevoAdmin = administradorModel({
            name, 
            lastName,
            email,
            password: contraseñaHash,
            isVerified: false
        });

        await nuevoAdmin.save();

        const codigoAleatorio = crypto.randomBytes(3).toString("hex");

        const tokenCodigo = jsonwebtoken.sign(
            {email, codigoAleatorio},
            config.JWT.secret,
            {expiresIn: "15m"}
        );

        res.cookie("tokenRegistroCookie", tokenCodigo, {maxAge: 15 * 60 * 1000});

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.User_email,
                pass: config.email.User_password
            }
        });

        const enviarCorreo = {
            from: config.email.User_email,
            to: email,
            subject: `codigo de verificacion: ${codigoAleatorio}`,
            text: "Codigo de verificacion, usarlo antes de 15 minutos"
        }

        transporter.sendMail(enviarCorreo, (error, info) => {
            if (error) {
                console.log("error" + error)
                return res.status(200).json({message: "error enviando el correo"})
            };
            return res.status(200).json({message: "correo enviado"})
        })
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"});
    }
}

registroAdminController.verificarCodigo = async (req, res) => {
    try {
        const {solicitarCodigo} = req.body;

        const tokenRegistro = req.cookies.tokenRegistroCookie;

        const decoded = jsonwebtoken.verify(tokenRegistro, config.JWT.secret);

        const {email, codigoAleatorio: storedCode} = decoded;

        if (solicitarCodigo !== storedCode) {
            return res.status(400).json({message: "Codigo Invalido"})
        }

        const admin = await administradorModel.findOne({email});

        admin.isVerified = true;

        await admin.save();

       /*  res.clearCookie("tokenRegistroCookie") */

        return res.status(200).json({message: "Email Verificado"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"});
    }
}



export default registroAdminController;