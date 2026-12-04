
import express from "express";

const router = express.Router();

// Connect Node.js backend to Python ML API
router.post("/predict", async (req, res) => {
    try {
        const response = await fetch("http://127.0.0.1:5001/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(req.body)
        });

        const result = await response.json();

        return res.status(response.status).json(result);

    } catch (error) {
        console.error("ML API connection error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to connect to the AgroSmart ML service."
        });
    }
});

export default router;
