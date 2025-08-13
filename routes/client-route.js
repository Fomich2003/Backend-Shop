const express = require("express")
const { registerUser, loginUser, verifUser, updateUser, getAllClients, deleteClients } = require("../controllers/clients-controller.js")
const checkToken = require('../middlewares/checkToken.js')
const checkModerToken = require("../middlewares/checkModerToken.js")
const clientRouter = express.Router()

clientRouter.post("/register", registerUser)
clientRouter.post("/login", loginUser)
clientRouter.post("/verif", checkToken, verifUser)
clientRouter.post("/update", checkToken, updateUser)
clientRouter.get("/all", checkModerToken, getAllClients)
clientRouter.delete("/delete/:id", checkModerToken, deleteClients)

module.exports = clientRouter