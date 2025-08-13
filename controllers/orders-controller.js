const OrderModel = require("../models/order-model.js")
const { createUser } = require("./clients-controller.js")
const roles = require("../constants/moderators.js");
const ClientModel = require("../models/client-model.js")

async function getClientOrders(req, res) {
	try {

		const { _id } = req.user

		const allOrders = await OrderModel.find({ userId: _id })

		if (!allOrders) return res.status(404).json({ status: false, message: "Orders empty" })

		return res.status(200).json({ status: true, allOrders })
	} catch (error) {
		return res.status(500).json({ message: error.message })
	}
}

async function createOrder(req, res) {
	try {
		const { name, lastname, email, phone, delivery, deliveryAddress, deliveryWarehouse, prodsList, fullPrice } = req.body

		if (!name || !lastname || !email || !phone || !delivery || !deliveryAddress || !deliveryWarehouse || !prodsList || !fullPrice) return res.status(404).json({ message: "You must send all field" })
		let existingUser = await ClientModel.findOne({ email });

		if (!existingUser) {
			console.log("Creating... new user");
			existingUser = await createUser({ name, lastname, email, phone })
		}

		const newOrder = new OrderModel({
			userId: existingUser._id,
			name,
			lastname,
			email,
			phone,
			delivery,
			deliveryAddress,
			deliveryWarehouse,
			prodsList,
			fullPrice
		})

		await newOrder.save()

		return res.status(200).json({ status: true, newOrder, existingUser })
	} catch (error) {
		return res.status(500).json({ message: error.message })
	}
}

async function getAllOrders(req, res) {
	try {
		const allOrders = await OrderModel.find({})

		if (!allOrders) return res.status(404).json({ status: false, message: "Orders empty" })

		return res.status(200).json(allOrders)
	} catch (error) {
		return res.status(500).json({ message: error.message })
	}
}

async function deleteOrder(req, res) {
	try {
		let moderator = req.moderator;

		if (!moderator || !roles.modders.includes(moderator.role)) {
			return res.status(403).json({ status: false, message: "You don't have permission" });
		}

		const { id } = req.params;

		if (!id) {
			return res.status(400).json({ status: false, message: "Order ID is required" });
		}

		const deletedOrder = await OrderModel.findByIdAndDelete(id);

		if (!deletedOrder) {
			return res.status(404).json({ status: false, message: "Order not found" });
		}

		return res.status(200).json({ status: true, message: "Order deleted successfully", deletedOrder });
	} catch (error) {
		console.error("Error deleting order:", error);
		return res.status(500).json({ status: false, message: "Internal server error", error });
	}
}

async function changeStatus(req, res) {
	try {

		let moderator = req.moderator;

		if (!moderator || !roles.modders.includes(moderator.role)) {
			return res.status(403).json({ status: false, message: "You don't have permission" });
		}

		const { _id, status } = req.body

		if ( !_id || !status ) return res.status(404).send({ message: "All field is reqired" })


		const changeStatus = await OrderModel.findByIdAndUpdate(_id, { status }, { new: true, runValidators: true })

		return res.status(200).json({ changeStatus, message: "Order was updated!" })
	} catch (error) {
		return res.status(500).send(error.message)
	}
}

module.exports = {
	createOrder, getClientOrders, getAllOrders, deleteOrder, changeStatus
}
