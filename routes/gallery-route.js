    const express = require("express");

    const { uploadProductImages, deletedImage, getImageLinks } = require("../controllers/gallery-controller.js");
    const { upload, processImages, getAllImageNames } = require("../middlewares/uploadImage.js");
    const checkModerToken = require("../middlewares/checkModerToken.js");

    const galleryRouter = express.Router();

    galleryRouter.get("/images", checkModerToken, getAllImageNames, getImageLinks);
    galleryRouter.post("/upload-images", checkModerToken, upload, processImages, uploadProductImages);
    galleryRouter.delete("/delete-image/:imageName", checkModerToken, deletedImage);

    module.exports = galleryRouter;
