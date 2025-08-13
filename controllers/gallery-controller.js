const fs = require("fs");
const path = require("path");

async function uploadProductImages(req, res) {
	if (!req.uploadedFiles || req.uploadedFiles.length === 0) {
		return res.status(500).json({ status: false, message: "Файли не оброблені" });
	}

	try {
		return res.status(200).json({
			status: true,
			message: "Зображення успішно завантажені!",
			images: req.uploadedFiles
		});
	} catch (error) {
		return res.status(500).json({ status: false, message: error.message })
	}
}

async function deletedImage(req, res) {
	try {
		const deletedImageName = req.params.imageName;

		if (!deletedImageName) {
			return res.status(400).json({ status: false, message: "Ім'я зображення не вказано" });
		}

		const imagePath = path.join(__dirname, "..", "assets", "img", "products", deletedImageName);

		if (!fs.existsSync(imagePath)) {
			return res.status(404).json({ status: false, message: "Файл не знайдено" });
		}

		fs.unlinkSync(imagePath);

		return res.status(200).json({
			status: true,
			deletedImageName,
			message: "Файл успішно видалено з файлової системи",
		});
	} catch (error) {
		console.error("Помилка при видаленні файлу:", error);
		return res.status(500).json({ status: false, message: "Помилка сервера при видаленні файлу" });
	}
}
async function getImageLinks(req, res) {
	const imageNames = req.imageNames;

	if (!imageNames) return res.status(200).json({ status: false, message: "Фото не знайдено!" })

	try {
		return res.status(200).json({
			status: true,
			allImageNames: imageNames,
			message: "Зображення успішно отримано!",
		});
	} catch (error) {
		return res.status(500).json({ status: false, message: error.message })
	}
}

module.exports = { uploadProductImages, deletedImage, getImageLinks };
