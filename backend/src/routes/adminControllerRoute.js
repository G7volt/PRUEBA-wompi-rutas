import express from "express";
import adminController from "../controller/adminController.js";

const adminRoute = express.Router();

adminRoute.route("/")
.get(adminController.getAll);

adminRoute.route("/:id")
.get(adminController.getById)
.put(adminController.updateAdmin)
.delete(adminController.deleteAdmin)

export default adminRoute;