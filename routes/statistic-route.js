const express = require("express")
const statisticRouter = express.Router()
const { getStatistics } = require("../controllers/statistic-controller.js")
const checkModerToken = require("../middlewares/checkModerToken.js")

statisticRouter.get("/", checkModerToken, getStatistics)

module.exports = statisticRouter;