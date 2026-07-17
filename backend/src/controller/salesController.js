 import salesModel from "../models/salesModel.js";

const salesController = {};
 
salesController.getSales = async (req, res) => {
    try {
        const sales = await salesModel.find();
        if (!sales) {
            return res.status(404).json({message: "No hay ventas disponibles"})
        }
        return res.status(200).json(sales);
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}
 
salesController.insertSale = async (req, res) => {
    try {
        let {clienteId, quantity, purchaseDate, total, paymentStatus, transactionId} = req.body;

        const newSale = salesModel({
            clienteId, 
            quantity, 
            purchaseDate: Date.now(), 
            total,
            paymentStatus,
            transactionId
        })
        await newSale.save()
 
        return res.status(200).json({message: "Venta Guardada"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}
 
salesController.deleteSale = async (req, res) => {
    try {
        const deleteSale = await salesModel.findByIdAndDelete(req.params.id)
 
        if(!deleteSale){
            return res.status(404).json({message: "No Hay ventas"})
        }

        return res.status(200).json({message: "Venta Eliminada"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}
 
salesController.updateSales = async (req, res) => {
    try {
        let {clienteId, quantity, purchaseDate, total, paymentStatus, transactionId} = req.body;
 
        await salesModel.findByIdAndUpdate(req.params.id, {
            clienteId, 
            quantity, 
            purchaseDate: Date.now(), 
            total,
            paymentStatus,
            transactionId
        }, {new: true})

        return res.status(200).json({message: "Venta Actualizada"})
    } catch (error) {
        console.log("Error: " + error);
        return res.status(500).json({message: "Internal server error"});
    }
}
 
export default salesController;