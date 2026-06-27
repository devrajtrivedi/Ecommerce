const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productControllers");

const { isAuthenticated, isAdmin } = require("../middleware/authMiddleware");

router.post("/", isAuthenticated, isAdmin, upload.array("images", 5), createProduct);

router.get("/", getAllProducts);

router.get("/:id", getSingleProduct);

router.put("/:id", isAuthenticated, isAdmin, updateProduct);

router.delete("/:id", isAuthenticated, isAdmin, deleteProduct);

module.exports = router;
