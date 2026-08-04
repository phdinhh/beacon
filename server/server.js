import express from "express";
import cors from "cors";
import { places } from "../client/src/data/places.js";

const app = express();

// Use environment port in production, fallback to 5000 locally
const PORT = process.env.PORT || 5000;

app.use(cors());

app.get("/api/places", (req, res) => {
    res.json(places);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})