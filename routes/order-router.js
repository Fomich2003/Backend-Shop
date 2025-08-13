const express = require("express")
const { createOrder, getClientOrders, getAllOrders, deleteOrder, changeStatus } = require("../controllers/orders-controller.js")
const checkToken = require("../middlewares/checkToken.js")
const checkModerToken = require("../middlewares/checkModerToken.js")
const orderRouter = express.Router()

orderRouter.get("/", checkToken, getClientOrders)
orderRouter.get("/all", checkModerToken, getAllOrders)
orderRouter.delete("/delete/:id", checkModerToken, deleteOrder)
orderRouter.patch("/change-status", checkModerToken, changeStatus)
orderRouter.post("/new-order", createOrder)

module.exports = orderRouter