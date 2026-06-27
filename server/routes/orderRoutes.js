const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
} = require("../controllers/orderControllers");

const { isAuthenticated, isAdmin } = require("../middleware/authMiddleware");

router.post("/", isAuthenticated, createOrder);

router.get("/my", isAuthenticated, getMyOrders);

router.get("/all", isAuthenticated, isAdmin, getAllOrders);

router.get("/:id", isAuthenticated, getOrderById);

router.put("/:id/status", isAuthenticated, isAdmin, updateOrderStatus);

module.exports = router;
