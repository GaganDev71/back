const router = require("express").Router();
const { createProduct, getProducts, getProduct } = require("../controllers/productController.js")

router.post("/newproduct", createProduct)
router.get("/products", getProducts)
router.get("/getproduct", getProduct)


module.exports = router 