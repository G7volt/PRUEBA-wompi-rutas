import express from "express";
import inicioSesionCliente from "../controller/inicioSesionClientes.js"

const inicioSesionClienteRoute = express.Router();

inicioSesionClienteRoute.route("/inicioSesion")
.post(inicioSesionCliente.logIn)

export default inicioSesionClienteRoute;