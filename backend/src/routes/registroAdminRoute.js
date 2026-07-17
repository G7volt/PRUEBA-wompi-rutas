import express from "express"
import registroAdmin from "../controller/registroAdmin.js"

const registroAdminRoute = express.Router()

registroAdminRoute.route("/registrar")
.post(registroAdmin.registrar)

registroAdminRoute.route("/verificarCodigo")
.post(registroAdmin.verificarCodigo)

export default registroAdminRoute;