import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcrypt from "bcryptjs";

import adminModel from "../models/administradorModel.js";

import { config } from "../../config.js";
import { text } from "stream/consumers";
import {error, info} from "console";

const adminController = {};

adminController.getAll = async (req, res) => {
    try {
        const getClients = await adminModel.find();

        if (!getClients) {
            return res.status(404).json({message: "No se econtraron administradores"})
        }

        return res.status(200).json(getClients);
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"});
    }
}

adminController.getById = async (req, res) => {
    try {
        
        const getClient = await adminModel.getById(req.params.id)

        if (!getClient) {
            return res.status(404).json({message: "No se encontro el administrador"})
        }

        return res.status(200).json(getClient)
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"});
    }
}

adminController.updateAdmin = async (req, res) => {
    try {

        let {name, lastName, email} = req.body

        name = name?.trim();
        lastName = lastName?.trim();
        email = email?.trim();

        const admin = await adminModel.findById(req.params.id);

        if (!admin) {
            return req.status(404).json({message: "No se encontro el administrador"})
        }

        admin.name = name ?? admin.name;
        admin. lastName = lastName ?? admin.lastName;
        admin.email = email ?? admin.email;

        await admin.save()

        return res.status(200).json({message: "Administrador actualizado"})
        
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"});
    }
}

adminController.deleteAdmin = async (req, res) => {
    try {
        
        const deleteAdmin = await adminModel.findByIdAndDelete(req.params.id)

        if (!deleteAdmin) {
            return res.status(404).json({message: "No se encontro ese administrador"})
        }

        return res.status(200).json({message: "El administrador ha sido eliminado"})

    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"});
    }
}

export default adminController;