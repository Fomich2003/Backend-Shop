const fs = require("fs");
const path = require("path");

const ProductModel = require("../models/product-model.js");
const OrderModel = require("../models/order-model.js");
const ClientModel = require("../models/client-model.js");
const CommentsModel = require("../models/comment-model.js");
const ModeratorModel = require("../models/moderator-model.js");

async function getStatistics(req, res) {
    try {
        const exProducts = await ProductModel.find({});
        const exOrders = await OrderModel.find({});
        const exClients = await ClientModel.find({});
        const exComments = await CommentsModel.find({});
        const exModerator = await ModeratorModel.find({});

        const uploadDir = path.join(process.cwd(), "assets/img/products");

        let photoCount = 0;
        if (fs.existsSync(uploadDir)) {
            photoCount = fs.readdirSync(uploadDir).filter(file => {
                return /\.(jpg|jpeg|png|gif|webp)$/i.test(file);
            }).length;
        }

        const statistic = {
            productCount: exProducts.length,
            orderCount: exOrders.length,
            clientCount: exClients.length,
            commentCount: exComments.length,
            moderatorCount: exModerator.length,
            photoCount: photoCount 
        };

        return res.status(200).json(statistic);

    } catch (error) {
        return res.status(500).json({ message: "Server error", error });
    }
}

module.exports = {
    getStatistics
};
