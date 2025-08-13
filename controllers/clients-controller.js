const generatePassword = require("../utils/ganeratePassword.js")
const ClientModel = require("../models/client-model.js")
const jwt = require("jsonwebtoken")
const clientModel = require("../models/client-model.js")
const { deleteComments } = require("./comments-controller.js")
const roles = require("../constants/moderators.js");

async function registerUser(req, res) {
	try {
		const { name, lastname, login, email, password, phone } = req.body

		const newUser = await createUser({ name, lastname, login, email, password, phone })

		const userWithoutPassword = newUser.toObject();
		delete userWithoutPassword.password;

		const token = jwt.sign({ id: newUser._id }, "1111", { expiresIn: "2d" });

		return res.status(200).json({ user: userWithoutPassword, token })
	} catch (error) {
		return res.status(500).json({ message: error.message })
	}
}

async function createUser({ name, lastname, login, email, password, phone }) {
	try {
		if (!name || !lastname || !email || !phone) throw new Error("You must send all user field")

		if (!password) {
			password = generatePassword()
		}

		if (!login) {
			login = email.split("@")[0]
		}

		const existingUser = await ClientModel.findOne({ email });

		if (existingUser) throw new Error("User with this login, email, or phone already exists")

		const newUser = new ClientModel({
			name, lastname, login, email, password, phone
		})

		await newUser.save()

		return newUser
	} catch (error) {
		throw error
	}
}

async function loginUser(req, res) {
	try {
		const { email, password } = req.body

		if (!email || !password) return res.status(404).json({ message: "You must send all field" })

		const existingUser = await ClientModel.findOne({ email, password });

		if (!existingUser) return res.status(409).json({ message: "Login or password invalid" });

		const userWithoutPassword = existingUser.toObject();
		delete userWithoutPassword.password;

		const token = jwt.sign({ id: existingUser._id }, "1111", { expiresIn: "2d" });

		return res.status(200).json({ user: userWithoutPassword, token })
	} catch (error) {
		return res.status(500).json({ message: error })
	}
}

async function verifUser(req, res) {
	try {
		const user = req.user
		const userWithoutPassword = user.toObject();
		delete userWithoutPassword.password;
		return res.status(200).json({ user: userWithoutPassword })
	} catch (error) {
		return res.status(500).json({ message: error })
	}
}

async function updateUser(req, res) {
	try {
		const { name, lastname, login, email, password, phone } = req.body
		const user = req.user

		if (!name || !lastname || !login || !email || !password || !phone) return res.status(404).json({ message: "You must send all field" })

		const updatedUser = await ClientModel.findByIdAndUpdate(user._id, { name, lastname, login, email, password, phone }, { new: true })

		const userWithoutPassword = updatedUser.toObject();
		delete userWithoutPassword.password;

		return res.status(200).json({ user: userWithoutPassword })
	} catch (error) {
		return res.status(500).json({ message: error })
	}
}

async function getAllClients(req, res) {
	try {
		const allClients = await ClientModel.find({})

		if (!allClients) return res.status(404).json({ status: false, message: "Clients empty" })

		return res.status(200).json(allClients)
	} catch (error) {
		return res.status(500).json({ message: error.message })
	}
}

async function deleteClients(req, res) {
try {
		let moderator = req.moderator;

		if (!moderator || !roles.modders.includes(moderator.role)) {
			return res.status(403).json({ status: false, message: "You don't have permission" });
		}

		const { id } = req.params;

		if (!id) {
			return res.status(400).json({ status: false, message: "Client ID is required" });
		}

		const deletedClient = await ClientModel.findByIdAndDelete(id);

		if (!deletedClient) {
			return res.status(404).json({ status: false, message: "Client not found" });
		}

		return res.status(200).json({ status: true, message: "Client deleted successfully", deletedClient });
	} catch (error) {
		console.error("Error deleting order:", error);
		return res.status(500).json({ status: false, message: "Internal server error", error });
	}
}

module.exports = {
	loginUser, registerUser, verifUser, updateUser, createUser, getAllClients, deleteClients
}