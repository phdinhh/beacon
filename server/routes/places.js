import express from "express";
import pool from "../db/index.js";
import { createPlacesService } from "../services/places.js";

const router = express.Router();
const places = createPlacesService(pool);

router.get("/", async (req, res) => {
    try {
        res.json(await places.listPlaces());
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to fetch places",
        });
    }
});

export default router;