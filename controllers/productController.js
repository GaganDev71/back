const Product = require("../models/product")

let createProduct = async (req, res) => {
    try {
        let newProduct = await Product.insertOne({ ...req.body });
        res.status(201).json({ success: true, message: "done", data: newProduct })
    } catch (error) {
        res.status(400).json({ sucess: false, message: error.message })
    }
}
let getProducts = async (req, res) => {
    try {
        // let newProduct = await Product.find().select(["-name"]).populate("listedBy", ["-password"]);
        // let newProduct = await Product.find({
        //    price:{ "$lte": 10 }
        // }) 
        // let newProduct = await Product.find({
        //    price:{ "$gte": 10 }
        // }) 
        // let newProduct = await Product.find({
        //     "$or": [
        //         { price: { "$eq": 599 } },
        //         { category: "Stationery" },
        //     ]
        // })
        // let newProduct = await Product.find({
        //     "$and":[
        //         {price:{ "$lte":599}},
        //         {price:{ "$gte":299}},
        //     ]
        // }) 
       

        res.status(201).json({ success: true, message: "done", data: newProduct, count: newProduct.length })
    } catch (error) {
        res.status(400).json({ sucess: false, message: error.message })
    }
}
let getProduct = async (req, res) => {
    try {
        let newProduct = await Product.findOne({ ...req.query })
        res.status(201).json({ success: true, message: "done", data: newProduct })
    } catch (error) {
        res.status(400).json({ sucess: false, message: error.message })
    }
}
module.exports = { createProduct, getProducts, getProduct }

