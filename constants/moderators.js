const roles = {
	owner: ["owner"],
	directors: ["owner", "admin"],
	modders: ["owner", "admin", "modders"],
	employee: ["owner", "admin", "modders", "cleaner"],
}

module.exports = roles