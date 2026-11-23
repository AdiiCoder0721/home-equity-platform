const express = require("express");
const authorizeRoles = require("../../middlewares/roleMiddleware");

const {
  createProperty,
  getMyProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
} = require("./property.controller");

const { protect } = require("../../middlewares/authMiddleware");

const router = express.Router();

// Homeowner-only routes
router.post(
  "/",
  protect,
  authorizeRoles("homeowner"),
  createProperty
);

router.get(
  "/my-properties",
  protect,
  authorizeRoles("homeowner"),
  getMyProperties
);

router.get(
  "/:id",
  protect,
  authorizeRoles("homeowner"),
  getPropertyById
);

router.patch(
  "/:id",
  protect,
  authorizeRoles("homeowner"),
  updateProperty
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("homeowner"),
  deleteProperty
);

module.exports = router;