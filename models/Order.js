import mongoose from "mongoose";

const { Schema, model } = mongoose;

const orderSchema = new Schema({
  date: {
    type: Date,
    default: Date.now,
  },
  order: {
    type: Number,
    required: true,
  },
  list: [
    {
      name: String,
      quantity: Number,
      cost: Number,
    },
  ],
  user: {
    type: Schema.Types.ObjectId,
    ref: "users",
  },
});

export default model("orders", orderSchema);
