const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const commentschema = new Schema({
	productId: {
		type: String,
		required: true
	},
	author: {
		type: Schema.Types.ObjectId, ref: "clients", required: true
	},
	text: {
		type: String,
		required: true
	},
	rate: {
		type: Number,
		required: true
	},
	createdAt: {
		type: Date,
		default: Date.now,
	}
});

module.exports = mongoose.model('comments', commentschema);