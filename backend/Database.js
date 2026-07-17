import mongoose from "mongoose";
import {config} from "./config.js"

mongoose.connect(config.db.URL)

const connection = mongoose.connection;

connection.once("open", ()=> {
    console.log("conexion a la base exitosa")
})

connection.on("disconnected", () => {
    console.log("Base desconectada")
})

connection.on("error", (err) => {
    console.log("error en el servido", err)
})

connection();

export default connection;