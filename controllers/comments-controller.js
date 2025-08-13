const ProductModel = require("../models/product-model.js");
const CommentsModel = require("../models/comment-model.js");

async function createComment(req, res) {
    try {
        const user = req.user;
        const { productId, text, rate } = req.body;

        if (!productId || !text || !rate || !user) {
            return res.status(400).json({ status: false, message: "All fields are required" });
        }

        if (rate < 1 || rate > 10   ) {
            return res.status(400).json({ status: false, message: "Rate must be between 1 and 5" });
        }

        const newComment = new CommentsModel({ 
            productId, 
            text, 
            rate, 
            author: user._id 
        });
        await newComment.save();

        const updatedProduct = await ProductModel.findByIdAndUpdate(
            productId,
            { $push: { comments: newComment._id } },
            { new: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ status: false, message: "Product not found" });
        }

        return res.status(201).json({ 
            status: true, 
            data: { 
                comment: newComment, 
                product: updatedProduct 
            } 
        });
    } catch (error) {
        console.error("Create comment error:", error);
        return res.status(500).json({ status: false, message: "Server error", error: error.message });
    }
}

async function getCommentByProduct(req, res) {
    try {
        const { productId } = req.params;

        if (!productId) {
            return res.status(400).json({ status: false, message: "Product ID is required" });
        }

        const allComments = await CommentsModel.find({ productId })
            .populate("author", "name lastname")
            .sort({ createdAt: -1 });

        return res.status(200).json({ 
            status: true, 
            data: allComments 
        });
    } catch (error) {
        console.error("Get comments by product error:", error);
        return res.status(500).json({ status: false, message: "Server error", error: error.message });
    }
}

async function getAllComments(req, res) {
    try {
        const comments = await CommentsModel.find()
            .populate("author", "name lastname")
            .sort({ createdAt: -1 });

        const formatted = comments.map(c => ({
            _id: c._id,
            name: c.author?.name || "NoName",
            lastname: c.author?.lastname || "NoLastName",
            text: c.text,
            rate: c.rate,
            createdAt: c.createdAt,
            productId: c.productId
        }));

        return res.status(200).json({ 
            status: true, 
            data: formatted 
        });
    } catch (error) {
        console.error("Get all comments error:", error);
        return res.status(500).json({ status: false, message: "Server error", error: error.message });
    }
}

async function deleteComments(req, res) {
    try {
        const { commentIds } = req.body;

        if (!commentIds || !Array.isArray(commentIds) || commentIds.length === 0) {
            return res.status(400).json({ status: false, message: "No comment IDs provided" });
        }

        const deleted = await CommentsModel.deleteMany({ _id: { $in: commentIds } });

        await ProductModel.updateMany(
            { comments: { $in: commentIds } },
            { $pull: { comments: { $in: commentIds } } }
        );

        return res.status(200).json({ 
            status: true, 
            message: "Comments deleted successfully",
            deletedCount: deleted.deletedCount 
        });
    } catch (error) {
        console.error("Delete comments error:", error);
        return res.status(500).json({ status: false, message: "Server error", error: error.message });
    }
}

async function deleteCommentById(req, res) {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ status: false, message: "Comment ID is required" });
        }

        const deleted = await CommentsModel.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ status: false, message: "Comment not found" });
        }

        await ProductModel.updateMany(
            { comments: id },
            { $pull: { comments: id } }
        );

        return res.status(200).json({ 
            status: true, 
            message: "Comment deleted successfully" 
        });
    } catch (error) {
        console.error("Delete comment by ID error:", error);
        return res.status(500).json({ status: false, message: "Server error", error: error.message });
    }
}

module.exports = {
    createComment,
    getCommentByProduct,
    getAllComments,
    deleteComments,
    deleteCommentById
};