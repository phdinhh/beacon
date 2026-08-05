import "./db/index.js";
import express from "express";
import cors from "cors";
import placesRouter from "./routes/places.js";

const app = express();

// Use environment port in production, fallback to 5000 locally
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api/places", placesRouter);

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})