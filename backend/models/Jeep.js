import mongoose from "mongoose";

const tireConditionEnum = ["New", "Good", "Worn", "Needs Replacement"];

const jeepSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    model: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    color: {
      type: String,
      default: "Green",
    },
    price: {
      type: Number,
      required: true,
    },
    // The "four tires" — one condition per wheel
    tires: {
      frontLeft: { type: String, enum: tireConditionEnum, default: "New" },
      frontRight: { type: String, enum: tireConditionEnum, default: "New" },
      rearLeft: { type: String, enum: tireConditionEnum, default: "New" },
      rearRight: { type: String, enum: tireConditionEnum, default: "New" },
    },
  },
  { timestamps: true }
);

export default mongoose.model("Jeep", jeepSchema);
