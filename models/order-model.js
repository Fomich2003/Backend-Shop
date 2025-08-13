const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const orderSchema = new Schema({
	userId: {
		type: String,
		required: true
	},
	name: {
		type: String,
		required: true
	},
	lastname: {
		type: String,
		required: true
	},
	phone: {
		type: String,
		required: true
	},
	delivery: {
		type: String,
		required: true
	},
	deliveryAddress: {
		type: String,
		required: true
	},
	deliveryWarehouse: {
		type: String,
		required: true
	},
	prodsList: {
		type: Array,
		required: true
	},
	fullPrice: {
		type: Number,
		required: true
	},
	status: {
		type: String,
		required: false,
		default: "створення",
		enum: [
                "створення",
                "в очікуванні",
                "надіслано",
                "доставлено",
                "відмовлено",
                "повернення коштів",
				"отримано",
            ]
	},
	createdAt: {
		type: Date,
		default: Date.now,
	}
});

module.exports = mongoose.model('orders', orderSchema);