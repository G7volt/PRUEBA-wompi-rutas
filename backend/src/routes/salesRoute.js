import express from "express"
import salesController from "../controller/salesController.js"
import {validateAuthCookie} from "../middleware/authMiddleware.js"

const salesRoute = express.Router();

salesRoute.route("/")
.get(validateAuthCookie(["Administrador"]), salesController.getSales)
.post(validateAuthCookie(["Cliente"])), salesController.insertSale

salesRoute.route("/:id")
.put(validateAuthCookie(["Administrador", "Cliente"]), salesController.updateSales)
.delete(validateAuthCookie(["Administrador"]), salesController.deleteSale)

export default salesRoute;