const jwt = require("jsonwebtoken")
const ClientModel = require("../models/client-model.js")

async function checkToken(req, res, next) {
	try {
		const token = req.headers["authorization"]?.split(" ")[1]

		if (!token) return res.status(404).json({ message: "Token is undefined or is not valid" })

		const decode = jwt.verify(token, "1111")

		const exUser = await ClientModel.findById(decode.id)

		if (!exUser) return res.status(404).json({ message: "Token is undefined or is not valid" })

		req.user = exUser

		next()
	} catch (error) {
		return res.status(500).json({ message: error })
	}
}

module.exports = checkToken
