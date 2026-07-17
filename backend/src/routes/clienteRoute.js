import express from "express";
import clienteController from "../controller/clienteController.js"

const clienteRoute = express.Router()

clienteRoute.route("/")
.get(clienteController.getAll)

clienteRoute.route("/:id")
.get(clienteController.getById)
.put(clienteController.updateClient)
.delete(clienteController.deleteCliente)

export default clienteRoute;
