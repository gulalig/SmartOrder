import Category from "../models/Category.js";
import Position from "../models/Position.js";
import errorHandler from "../utils/errorHandler.js";

export const getAll = async (req, res) => {
  try {
    const categories = await Category.find({ user: req.user.id });
    res.status(200).json(categories);
  } catch (e) {
    errorHandler(res, e);
  }
};

export const getById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    res.status(200).json(category);
  } catch (e) {
    errorHandler(res, e);
  }
};

export const remove = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    await Position.deleteMany({ category: req.params.id });

    res.status(200).json({
      message: "Category deleted!",
    });
  } catch (e) {
    errorHandler(res, e);
  }
};

export const update = async (req, res) => {
  const updated = {
    name: req.body.name,
  };
  if (req.file) {
    updated.imageSrc = req.file.path;
  }

  try {
    const category = await Category.findOneAndUpdate(
      { _id: req.params.id },
      { $set: updated },
      { new: true },
    );
    res.status(200).json(category);
  } catch (e) {
    errorHandler(res, e);
  }
};

export const create = async (req, res) => {
  const category = new Category({
    name: req.body.name,
    user: req.user.id,
    imageSrc: req.file ? req.file.path : "",
  });
  try {
    await category.save();
    res.status(201).json(category);
  } catch (e) {
    errorHandler(res, e);
  }
};
