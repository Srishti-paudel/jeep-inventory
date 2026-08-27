import express from "express";
import Jeep from "../models/Jeep.js";

const router = express.Router();

// CREATE - Add a new jeep
router.post("/", async (req, res) => {
  try {
    const jeep = new Jeep(req.body);
    const savedJeep = await jeep.save();
    res.status(201).json(savedJeep);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// READ - Get all jeeps
router.get("/", async (req, res) => {
  try {
    const jeeps = await Jeep.find().sort({ createdAt: -1 });
    res.json(jeeps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// READ - Get a single jeep by id
router.get("/:id", async (req, res) => {
  try {
    const jeep = await Jeep.findById(req.params.id);
    if (!jeep) return res.status(404).json({ message: "Jeep not found" });
    res.json(jeep);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE - Edit a jeep (including individual tire conditions)
router.put("/:id", async (req, res) => {
  try {
    const updatedJeep = await Jeep.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedJeep) return res.status(404).json({ message: "Jeep not found" });
    res.json(updatedJeep);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE - Remove a jeep
router.delete("/:id", async (req, res) => {
  try {
    const deletedJeep = await Jeep.findByIdAndDelete(req.params.id);
    if (!deletedJeep) return res.status(404).json({ message: "Jeep not found" });
    res.json({ message: "Jeep deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
