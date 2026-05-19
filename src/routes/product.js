const express = require("express");
const router = express.Router();
const { addproduct,  getAllProduct, getSinglePRoduct, updateProduct, deleteProduct } = require("../controller/product");
const { authMiddleWare } = require("../Middleware/verifyToken");
const { upload } = require("../utils/multer");

router.post("/", authMiddleWare, upload.single("image"), addproduct);
router.get("/", getAllProduct);
router.get("/:id", getSinglePRoduct);
router.patch("/:id", updateProduct);
router.delete("/:id", authMiddleWare, deleteProduct);

module.exports = router;