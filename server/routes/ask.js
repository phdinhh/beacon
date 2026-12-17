import express from "express";
import { rateLimit } from "express-rate-limit";
import { askBeacon } from "../ask/loop.js";
import { ModelError } from "../ask/modelError.js";

const MAX_QUESTION_LENGTH = 300;
const QUESTIONS_PER_MINUTE = 5;

/**
 * Builds the POST /api/ask route.
 *
 * @param {Object} options
 * @param {{ generate: Function }} options.model - The Gemini or mock model.
 * @param {Object} options.places - The places service.
 */
export function createAskRouter({ model, places }) {
    const router = express.Router();

    // Beacon has no accounts, so a "user" here is an IP address
    const limiter = rateLimit({
        windowMs: 60 * 1000,
        limit: QUESTIONS_PER_MINUTE,
        standardHeaders: "draft-8",
        legacyHeaders: false,
        message: {
            message: "You're asking questions too quickly. Please try again in a minute.",
        },
    });

    router.post("/", limiter, async (req, res) => {
        const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
        if (question.length === 0 || question.length > MAX_QUESTION_LENGTH) {
            return res.status(400).json({
                message: `Please enter a question of up to ${MAX_QUESTION_LENGTH} characters.`,
            });
        }

        try {
            const { answer, toolCalls } = await askBeacon({ question, model, places });
            console.log("Ask Beacon tools:", toolCalls.map(({ name, ok }) => `${name} ${ok ? "ok" : "invalid"}`).join(", "));
            res.json({ answer });
        } catch (error) {
            if (error instanceof ModelError && error.code === "quota") {
                console.warn(error.message);
                return res.status(429).json({
                    message: "Ask Beacon is getting a lot of questions right now. Please try again in a minute.",
                });
            }
            if (error instanceof ModelError) {
                console.error(error.message);
                return res.status(503).json({
                    message: "Ask Beacon isn't available right now. Please try again later.",
                });
            }
            console.error(error);
            res.status(500).json({
                message: "Something went wrong answering that question.",
            });
        }
    });

    return router;
}
