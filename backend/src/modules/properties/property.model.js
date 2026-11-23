const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: [true, "Property title is required"],
      trim: true,
    },

    address: {
      type: String,
      required: [true, "Property address is required"],
      trim: true,
    },

    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },

    state: {
      type: String,
      required: [true, "State is required"],
      trim: true,
    },

    pincode: {
      type: String,
      required: [true, "Pincode is required"],
      trim: true,
    },

    propertyType: {
      type: String,
      required: [true, "Property type is required"],
      trim: true,
    },

    area: {
      type: Number,
      required: [true, "Property area is required"],
      min: 1,
    },

    areaUnit: {
      type: String,
      enum: ["sqft", "sqm"],
      default: "sqft",
    },

    estimatedValue: {
      type: Number,
      required: [true, "Estimated property value is required"],
      min: 1,
    },

    status: {
      type: String,
      enum: ["pending_review", "verified", "rejected"],
      default: "pending_review",
    },
  },
  {
    timestamps: true,
  }
);

const Property = mongoose.model("Property", propertySchema);

module.exports = Property;