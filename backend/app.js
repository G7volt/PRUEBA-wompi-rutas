import express from "express";

//Import de rutas
import clienteRoute from "./src/routes/clienteRoute.js";
import registroClienteRoute from "./src/routes/registroClienteRoute.js";
import inicioSesionClienteRoute from "./src/routes/logInClienteRoute.js";

import adminRoute from "./src/routes/adminControllerRoute.js";
import registroAdminRoute from "./src/routes/registroAdminRoute.js"
import inicioSesionAdminRoute from "./src/routes/inicioSesionAdminRoute.js"

import wompiRoutes from "./src/routes/wompiRoutes.js";
import salesRoute from "./src/routes/salesRoute.js";
//---------------
import cookieParser from "cookie-parser";
import cors from "cors"
import {config} from "./config.js";

const app = express();
app.use(express.json())

app.use(cookieParser());
app.use(express.json());

//Endpoints
app.use("/apiWompi/clientes", clienteRoute)
app.use("/apiWompi/registroCliente", registroClienteRoute)
app.use("/apiWompi/inicioSesionCliente", inicioSesionClienteRoute)

app.use("/apiWompi/admin", adminRoute)
app.use("/apiWompi/registrarAdmin", registroAdminRoute)
app.use("/apiWompi/inicioSesionAdmin", inicioSesionAdminRoute)

app.use("/apiWompi/wompiPayment", wompiRoutes);
app.use("/apiWompi/ventas", salesRoute)
//--------------

export default app;
