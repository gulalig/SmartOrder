import Position from "../models/Position.js";
import errorHandler from "../utils/errorHandler.js";

export const getByCategoryId = async (req, res) => {
  try {
    const positions = await Position.find({
      category: req.params.categoryId,
      user: req.user.id,
    });
    res.status(200).json(positions);
  } catch (e) {
    errorHandler(res, e);
  }
};

export const create = async (req, res) => {
  try {
    const position = await new Position({
      name: req.body.name,
      cost: req.body.cost,
      category: req.body.category,
      user: req.user.id,
    }).save();
    res.status(201).json(position);
  } catch (e) {
    errorHandler(res, e);
  }
};

export const update = async (req, res) => {
  try {
    const position = await Position.findOneAndUpdate(
      {_id: req.params.id},
      {$set: req.body},
      {new: true}
    )
    res.status(200).json(position)
  } catch (e) {
    errorHandler(res, e);
  }
};

export const remove = async (req, res) => {
  try {
    const position = await Position.findByIdAndDelete(req.params.id);

    if (!position) {
      return res.status(404).json({ message: "Position not found" });
    }

    res.status(200).json({
      message: "Position deleted!",
    });
  } catch (e) {
    errorHandler(res, e);
  }
};
