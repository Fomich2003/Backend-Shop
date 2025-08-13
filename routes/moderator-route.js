const express = require("express")
const checkModerToken = require("../middlewares/checkModerToken.js")
const { loginModerator, updateModerator, verifModerator, getAllModerator, deleteModerator, createModerator } = require("../controllers/moderators-controller.js")
const moderatorRouter = express.Router()

moderatorRouter.post("/login", loginModerator)
moderatorRouter.post("/verif", checkModerToken, verifModerator)
moderatorRouter.post("/update", checkModerToken, updateModerator)
moderatorRouter.post("/create", checkModerToken, createModerator)
moderatorRouter.get("/all", checkModerToken, getAllModerator)
moderatorRouter.delete("/delete/:id", checkModerToken, deleteModerator)

module.exports = moderatorRouter