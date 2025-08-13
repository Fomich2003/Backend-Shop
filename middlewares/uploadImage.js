const multer = require("multer");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const uploadDir = path.join(process.cwd(), "assets/img/products");

if (!fs.existsSync(uploadDir)) {
	fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
	if (!file.mimetype.startsWith("image/")) {
		return cb(new Error("Дозволено лише зображення!"), false);
	}
	cb(null, true);
};

const upload = multer({
	storage,
	fileFilter,
	limits: {
		fileSize: 5 * 1024 * 1024, // 5 mb 
		fieldSize: 50 * 1024 * 1024 // 50 mb
	}
}).array("images", 10);  // max 10 photo

const processImages = async (req, res, next) => {
	if (!req.files || req.files.length === 0) {
		return res.status(400).json({ status: false, message: "Файли не завантажені" });
	}

	try {
		const processedImages = await Promise.all(
			req.files.map(async (file, index) => {     // 10 photo
				const uniqueSuffix = `${index}-${Date.now()}`;  //  0-165465465465 
				const filename = `product-${uniqueSuffix}.webp`;  //  product-0-165465465465.webp
				const outputPath = path.join(uploadDir, filename); //  assets/img/products/product-0-165465465465.webp

				await sharp(file.buffer)
					.resize(800, 800, { fit: "inside", withoutEnlargement: true })
					.webp({ quality: 80 })
					.toFile(outputPath);

				return filename;  //  "assets/img/products/product-0-165465465465.webp"
			})
		);

		// processedImages = ["assets/img/products/product-0-165465465465.webp", ... , ...]

		req.uploadedFiles = processedImages
		next();
	} catch (error) {
		return res.status(500).json({
			status: false,
			message: "Помилка обробки зображень",
			error: error.toString()
		});
	}
};


const getAllImageNames = async (req, res, next) => {
	try {
		const files = await fs.promises.readdir(uploadDir);
		const imageNames = files.filter(file => file.match(/\.(jpg|jpeg|png|webp)$/i));
		req.imageNames = imageNames;
		next();
	} catch (error) {
		return res.status(500).json({
			status: false,
			message: "Помилка при отриманні назв зображень",
			error: error.toString(),
		});
	}
};

module.exports = { upload, processImages, getAllImageNames };
