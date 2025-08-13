const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const productSchema = new Schema({
	title: {
		type: String,
		required: true
	},
	descr: {
		type: String,
		required: true
	},
	price: {
		type: Number,
		required: true
	},
	discount: {
		type: Number,
		required: true
	},
	category: {
		type: String,
		required: true
	},
	imgs: {
		type: Array,
		required: true
	},
	comments: {
		type: [Schema.Types.ObjectId], ref: "comments", required: false, default: []
	},
	createdAt: {
		type: Date,
		default: Date.now,
	}
});

module.exports = mongoose.model('products', productSchema);