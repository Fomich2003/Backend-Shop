const express = require("express");
const { 
    createComment, 
    getCommentByProduct, 
    getAllComments, 
    deleteCommentById, 
    deleteComments
} = require("../controllers/comments-controller.js");
const checkToken = require('../middlewares/checkToken.js');
const checkModerToken = require("../middlewares/checkModerToken.js");

const commentRouter = express.Router();
commentRouter.post("/create", checkToken, createComment);
commentRouter.get("/all", checkModerToken, getAllComments);
commentRouter.get("/product/:productId", getCommentByProduct);
commentRouter.delete("/delete", checkModerToken, deleteComments);
commentRouter.delete("/delete/:id", checkModerToken, deleteCommentById);

module.exports = commentRouter;