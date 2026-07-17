import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcrypt from "bcryptjs";

import clienteModel from "../models/clienteModel.js";

import { config } from "../../config.js";
import { text } from "stream/consumers";
import {error, info} from "console";

const clienteController = {};

clienteController.getAll = async (req, res) => {
    try {
        const getClients = await clienteModel.find();

        if (!getClients) {
            return res.status(404).json({message: "No se econtraron clientes"})
        }

        return res.status(200).json(getClients);
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"});
    }
}

clienteController.getById = async (req, res) => {
    try {
        
        const getClient = await clienteModel.getById(req.params.id)

        if (!getClient) {
            return res.status(404).json({message: "No se encontro el cliente"})
        }

        return res.status(200).json(getClient)
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"});
    }
}

clienteController.updateClient = async (req, res) => {
    try {

        let {name, lastName, email} = req.body

        name = name?.trim();
        lastName = lastName?.trim();
        email = email?.trim();

        const cliente = await clienteModel.findById(req.params.id);

        if (!cliente) {
            return req.status(404).json({message: "No se encontro el cliente"})
        }

        cliente.name = name ?? cliente.name;
        cliente. lastName = lastName ?? cliente.lastName;
        cliente.email = email ?? cliente.email;

        await cliente.save()

        return res.status(200).json({message: "cliente actualizado"})
        
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"});
    }
}

clienteController.deleteCliente = async (req, res) => {
    try {
        
        const deleteCliente = await clienteModel.findByIdAndDelete(req.params.id)

        if (!deleteCliente) {
            return res.status(404).json({message: "No se encontro ese cliente"})
        }

        return res.status(200).json({message: "El cliente ha sido eliminado"})

    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal server error"});
    }
}

export default clienteController;