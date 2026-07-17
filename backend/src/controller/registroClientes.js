import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcrypt from "bcryptjs";
import cookieParser from "cookie-parser";

import clienteModel from "../models/clienteModel.js";

import { config } from "../../config.js";
import { text } from "stream/consumers";
import {error, info} from "console";

const registroClienteController = {};

registroClienteController.registrar = async (req, res) => {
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

        const econtrarCliente = await clienteModel.findOne({email});

        if (econtrarCliente) {
            return res.status(400).json({message: "Este correo ya esta registrado como usuario"})
        }

        const contraseñaHash = await bcrypt.hash(password, 10);

        const nuevoCliente = clienteModel({
            name, 
            lastName,
            email,
            password: contraseñaHash,
            isVerified: false
        });

        await nuevoCliente.save();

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

registroClienteController.verificarCodigo = async (req, res) => {
    try {
        const {solicitarCodigo} = req.body;

        const tokenRegistro = req.cookies.tokenRegistroCookie;

        const decoded = jsonwebtoken.verify(tokenRegistroCookie, config.JWT.secret);

        const {email, tokenRegistro: storedCode} = decoded;

        if (solicitarCodigo !== storedCode) {
            return res.status(400).json({message: "Codigo Invalido"})
        }

        const cliente = await clienteModel.findOne({email});

        cliente.isVerified = true;

        await cliente.save();

        res.clearCookie("tokenRegistroCookie")

        return res.status(200).json({message: "Email Verificado"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"});
    }
}



export default registroClienteController;