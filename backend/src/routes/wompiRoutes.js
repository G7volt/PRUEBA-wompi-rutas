import express from "express"
import wompiController from "../controller/wompiController.js"

const wompiRoutes = express.Router();

wompiRoutes.route("/generarToken")
.post(wompiController.generarToken)

wompiRoutes.route("/paymentTest")
.post(wompiController.paymentTest)

wompiRoutes.route("/payment3ds")
.post(wompiController.payment3ds)

export default wompiRoutes;