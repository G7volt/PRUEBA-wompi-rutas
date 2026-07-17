import express from "express"
import inicioSesionAdmin from "../controller/inicioSesionAdmin.js"

const inicioSesionAdminRoute = express.Router()

inicioSesionAdminRoute.route("/logIn")
.post(inicioSesionAdmin.logIn)

export default inicioSesionAdminRoute;