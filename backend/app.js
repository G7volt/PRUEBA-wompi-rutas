import express from "express";

//Import de rutas
import clienteRoute from "./src/routes/clienteRoute.js";
import registroClienteRoute from "./src/routes/registroClienteRoute.js";
import inicioSesionClienteRoute from "./src/routes/logInClienteRoute.js";
//---------------
import cookieParser from "cookie-parser";
import cors from "cors"

import {config} from "./config.js";


app.use(cookieParser());
app.use(express.json());

//Endpoints
app.use("/apiWompi/clientes", clienteRoute)
app.use("/apiWompi/registroCliente", registroClienteRoute)
app.use("/apiWompi/inicioSesionCliente", inicioSesionClienteRoute)
//--------------

export default app;
