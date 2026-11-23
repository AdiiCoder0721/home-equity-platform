const Property = require("./property.model");
const AppError = require("../../utils/AppError");

const createProperty = async (req, res, next) => {
  try {
    // Only homeowners can add properties
    if (req.user.role !== "homeowner") {
      return next(
        new AppError("Only homeowners can add properties", 403)
      );
    }

    const {
      title,
      address,
      city,
      state,
      pincode,
      propertyType,
      area,
      areaUnit,
      estimatedValue,
    } = req.body;

    // Create property
    const property = await Property.create({
      owner: req.user._id,
      title,
      address,
      city,
      state,
      pincode,
      propertyType,
      area,
      areaUnit,
      estimatedValue,
    });

    res.status(201).json({
      success: true,
      message: "Property submitted successfully",
      data: {
        property,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getMyProperties = async (req, res, next) => {
  try {
    const properties = await Property.find({
      owner: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Your properties fetched successfully",
      results: properties.length,
      data: {
        properties,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!property) {
      return next(
        new AppError("Property not found", 404)
      );
    }

    res.status(200).json({
      success: true,
      message: "Property details fetched successfully",
      data: {
        property,
      },
    });
  } catch (error) {
    next(error);
  }
};

const updateProperty = async (req, res, next) => {
  try {
    const allowedFields = [
      "title",
      "address",
      "city",
      "state",
      "pincode",
      "propertyType",
      "area",
      "areaUnit",
      "estimatedValue",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return next(
        new AppError("Please provide at least one field to update", 400)
      );
    }

    const property = await Property.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user._id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!property) {
      return next(new AppError("Property not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "Property updated successfully",
      data: {
        property,
      },
    });
  } catch (error) {
    next(error);
  }
};

const deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!property) {
      return next(
        new AppError("Property not found", 404)
      );
    }

    res.status(200).json({
      success: true,
      message: "Property deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProperty,
  getMyProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
};