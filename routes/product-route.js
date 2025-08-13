const express = require("express")
const { getAllProducts, updateProduct, createProduct, getProductById, deleteProduct } = require("../controllers/products-controller.js")
const productRouter = express.Router()
const checkModerToken = require("../middlewares/checkModerToken.js")

productRouter.get("/", getAllProducts)
productRouter.get("/:id", getProductById)
productRouter.put("/update", checkModerToken, updateProduct)
productRouter.post("/create", checkModerToken, createProduct)
productRouter.delete("/delete/:id", checkModerToken, deleteProduct)

module.exports = productRouter