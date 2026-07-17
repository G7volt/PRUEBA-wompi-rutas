import mongoose, {Schema, model} from "mongoose"
import clienteModel from "./clienteModel.js"

const salesSchema = new Schema({
    clienteId: {
        type: mongoose.Types.ObjectId,
        ref: clienteModel
    },
    quantity: {
        type: Number
    },
    purchaseDate: {
        type: Date,
        default: Date.now()
    },
    total: {
        type: Number
    },
    paymentStatus: {
        type: String
    },
    transactionId: {
        type: String
    }
}, {
    timestamps: true,
    new: true
})

export default model("Compras", salesSchema);