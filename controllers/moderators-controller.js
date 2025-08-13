const ModeratorModel = require("../models/moderator-model.js")
const jwt = require("jsonwebtoken")
const roles = require("../constants/moderators.js");

async function loginModerator(req, res) {
	try {
		const { login, password } = req.body

		if (!login || !password) return res.status(404).json({ message: "You must send all field" })

		const existingModerator = await ModeratorModel.findOne({ login, password });

		if (!existingModerator) return res.status(409).json({ message: "Login or password invalid" });

		const moderatorWithoutPassword = existingModerator.toObject();
		delete moderatorWithoutPassword.password;

		const token = jwt.sign({ id: existingModerator._id }, "1111", { expiresIn: "4h" });

		return res.status(200).json({ token })
	} catch (error) {
		return res.status(500).json({ message: error })
	}
}

async function verifModerator(req, res) {
	try {
		const moderator = req.moderator
		const moderatorWithoutPassword = moderator.toObject();
		delete moderatorWithoutPassword.password;
		return res.status(200).json({ moderator: moderatorWithoutPassword })
	} catch (error) {
		return res.status(500).json({ message: error })
	}
}

async function updateModerator(req, res) {
	try {
		const { name, lastname, login, role, password, phone } = req.body
		const moderator = req.moderator

		if (!name || !lastname || !login || !role || !password || !phone) return res.status(404).json({ message: "You must send all field" })

		const updatedModerator = await ModeratorModel.findByIdAndUpdate(moderator._id, { name, lastname, login, role, password, phone }, { new: true })

		const moderatorWithoutPassword = updatedModerator.toObject();
		delete moderatorWithoutPassword.password;

		return res.status(200).json({ moderator: moderatorWithoutPassword })
	} catch (error) {
		return res.status(500).json({ message: error })
	}
}

async function getAllModerator(req, res) {
	try {
		const allModerator = await ModeratorModel.find({})

		if (!allModerator) return res.status(404).json({ status: false, message: "Moderators empty" })

		return res.status(200).json(allModerator)
	} catch (error) {
		return res.status(500).json({ message: error.message })
	}
}

async function deleteModerator(req, res) {
	try {
		let moderator = req.moderator;

		if (!moderator || !roles.modders.includes(moderator.role)) {
			return res.status(403).json({ status: false, message: "You don't have permission" });
		}

		const { id } = req.params;

		if (!id) {
			return res.status(400).json({ status: false, message: "Moderator ID is required" });
		}

		if (id === String(moderator._id)) {
			return res.status(400).json({ status: false, message: "You cannnot delete yourself" });
		}

		const deletedModerator = await ModeratorModel.findByIdAndDelete(id);

		if (!deleteModerator) {
			return res.status(404).json({ status: false, message: "Moderator not found" });
		}

		return res.status(200).json({ status: true, message: "Moderator deleted successfully", deletedModerator });
	} catch (error) {
		console.error("Error deleting moderator:", error);
		return res.status(500).json({ status: false, message: "Internal server error", error });
	}
}

async function createModerator(req, res) {
	try {
		let moderator = req.moderator;
		const { name, lastname, phone, login, password, role } = req.body

		if (!moderator || !roles.owner.includes(moderator.role)) {
			return res.status(403).json({ status: false, message: "You dont have permission" })
		}

		if (!name || !lastname || !phone || !login || !password || !role) {
			return res.status(405).json({ status: false, message: "Missing fields" })
		}

		const exModders = await ModeratorModel.findOne({ login })

		if (exModders) return res.status(405).json({ status: false, message: "Moder with this login already exist" })

		const newModer = new ModeratorModel({
			name,
			lastname,
			phone,
			login,
			password,
			role
		})

		await newModer.save()

		return res.status(200).json({ status: true, message: "Moder was created" })
	} catch (error) {
		console.error("Error creating moderator:", error);
		return res.status(500).json({ status: false, message: "Internal server error", error })
	}
}

module.exports = {
	loginModerator, updateModerator, verifModerator, getAllModerator, deleteModerator, createModerator
}