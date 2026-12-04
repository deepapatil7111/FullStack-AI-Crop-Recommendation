import express from "express";
import Crop from "../models/Crop.js";

const router = express.Router();

// Get all crops
router.get("/", async (req, res) => {
    try {
        const crops = await Crop.find();
        res.status(200).json(crops);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching crops",
            error: error.message
        });
    }
});

// Add a new crop
router.post("/", async (req, res) => {
    try {
        const newCrop = new Crop(req.body);
        const savedCrop = await newCrop.save();

        res.status(201).json({
            message: "Crop added successfully",
            crop: savedCrop
        });
    } catch (error) {
        res.status(500).json({
            message: "Error adding crop",
            error: error.message
        });
    }
});

export default router;