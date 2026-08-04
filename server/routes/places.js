import express from "express";
import { places } from "../data/places.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json(places);
});

export default router;