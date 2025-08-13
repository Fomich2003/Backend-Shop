const jwt = require("jsonwebtoken")
const ModeratorModel = require("../models/moderator-model.js")

async function checkModerToken(req, res, next) {
	try {
		const token = req.headers["authorization"]?.split(" ")[1]

		if (!token) return res.status(404).json({ message: "Token is undefined or is not valid" })

		const decode = jwt.verify(token, "1111")

		const exModerator = await ModeratorModel.findById(decode.id)

		if (!exModerator) return res.status(404).json({ message: "Token is undefined or is not valid" })

		req.moderator = exModerator

		next()
	} catch (error) {
		return res.status(500).json({ message: error })
	}
}

module.exports = checkModerToken
