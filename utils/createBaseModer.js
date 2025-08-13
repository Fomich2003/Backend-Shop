const ModeratorModel = require("../models/moderator-model.js")

async function createBaseModer() {
	try {

		const count = await ModeratorModel.countDocuments();

		if (count === 0) {

			const newModer = new ModeratorModel({
				name: "Admin",
				lastname: "Admin",
				phone: "0000000000",
				login: "admin",
				password: "admin",
				role: "owner"
			})

			await newModer.save()

			return `Default moderator created!\nLogin: ${newModer.login}\nPassword: ${newModer.password}`
		}

		return `Moderators already exist, we have ${count} moderators`
	} catch (error) {
		return { status: false, error }
	}
}

module.exports = createBaseModer