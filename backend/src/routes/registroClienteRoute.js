import express from "express";
import registroClienteController from "../controller/registroClientes.js";

const registroClienteRoute = express.Router()

registroClienteRoute.route("/registrarCliente")
.post(registroClienteController.registrar)

registroClienteRoute.route("/verificarCodigo")
.post(registroClienteController.verificarCodigo);

export default registroClienteRoute;

