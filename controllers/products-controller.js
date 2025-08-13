const ProductModel = require("../models/product-model.js")
const roles = require("../constants/moderators.js");
const { model } = require("mongoose");

async function getAllProducts(req, res) {
	try {
		const { price, discount, category, limit } = req.query;

		let filter = {};

		if (price) {
			const [min, max] = price.split("-").map(Number);
			if (!isNaN(min) && !isNaN(max)) {
				filter.price = { $gte: min, $lte: max };
			} else {
				return res.status(400).send("Некоректний формат параметра 'price'. Використовуйте формат 'min-max'.");
			}
		}

		if (discount) {
			if (discount === "true") {
				filter.discount = { $gt: 0 };
			} else if (discount === "false") {
				filter.discount = 0;
			} else {
				return res.status(400).send("Некоректний параметр 'discount'. Використовуйте 'true' або 'false'.");
			}
		}

		if (category) {
			filter.category = category;
		}

		const allProducts = await ProductModel.find(filter).populate("comments").limit(+limit || 0);

		if (!allProducts.length) {
			return res.status(404).send("Продукти за заданими параметрами не знайдені!");
		}

		return res.status(200).json(allProducts);
	} catch (error) {
		return res.status(500).send("Помилка сервера: " + error.message);
	}
}

async function getProductById(req, res) {
	try {
		const { id } = req.params;

		if (!id) {
			return res.status(400).json({ status: false, message: "ID продукту обов'язковий!" });
		}

		const product = await ProductModel.findById(id)
		.populate({
			path: 'comments',
			populate: {
				path: 'author',
				model: 'clients',
				select: 'name lastname'
			}
		});

		if (!product) {
			return res.status(404).json({ status: false, message: "Продукт не знайдено!" });
		}

		return res.status(200).json({ status: true, product });
	} catch (error) {
		console.error("Error fetching product by ID:", error);
		return res.status(500).json({ status: false, message: "Внутрішня помилка сервера", error });
	}
}

async function createProduct(req, res) {
	try {

		let moderator = req.moderator

		if (!moderator || !roles.modders.includes(moderator.role)) return res.status(404).json({ status: false, message: "You dont have permissen" })

		const { title, descr, price, discount, category, imgs } = req.body
		console.log(title, descr, price, discount, category, imgs)

		if (!title || !descr || typeof price !== 'number' ||
			typeof discount !== 'number' || !category || !imgs) return res.status(404).send({ status: false, message: "All field is reqired" })


		const newProduct = new ProductModel({ title, descr, price, discount, category, imgs })

		await newProduct.save()

		return res.status(200).json({ message: "Product was created", status: true , newProduct })
	} catch (error) {
		return res.status(500).send(error)
	}
}

async function updateProduct(req, res) {
	try {

		let moderator = req.moderator

		if (!moderator || !roles.modders.includes(moderator.role)) return res.status(404).json({ status: false, message: "You dont have permissen" })

		const { _id, title, descr, price, discount, category, imgs } = req.body

		if (!_id || !title || !descr || typeof price !== 'number' ||
			typeof discount !== 'number' || !category) return res.status(404).send({ status: false, message: "All field is reqired" })

		const updatedProduct = await ProductModel.findByIdAndUpdate(_id, { title, descr, price, discount, category, imgs}, { new: true })

		return res.status(200).json({status: true,  updatedProduct, message: "Product was updated!"})
	} catch (error) {
		return res.status(500).send(error)
	}
}

async function deleteProduct(req, res) {
	try {
		let moderator = req.moderator;

		if (!moderator || !roles.modders.includes(moderator.role)) {
			return res.status(403).json({ status: false, message: "You don't have permission" });
		}

		const { id } = req.params;

		if (!id) {
			return res.status(400).json({ status: false, message: "Product ID is required" });
		}

		const deletedProduct = await ProductModel.findByIdAndDelete(id);

		if (!deletedProduct) {
			return res.status(404).json({ status: false, message: "Product not found" });
		}

		return res.status(200).json({ status: true, message: "Product deleted successfully", deletedProduct });
	} catch (error) {
		console.error("Error deleting product:", error);
		return res.status(500).json({ status: false, message: "Internal server error", error });
	}
}

module.exports = {
	getAllProducts, updateProduct, createProduct, getProductById, deleteProduct
}