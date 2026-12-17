import { createGeminiModel } from "./geminiModel.js";
import { createMockModel } from "./mockModel.js";
import { ModelError } from "./modelError.js";

const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";

/**
 * Picks the real or mock model from environment variables.
 *
 * @param {Object} env - Usually process.env.
 */
export function createModelFromEnv(env) {
    if (env.ASK_MODE === "mock") {
        console.log("Ask Beacon: mock mode, no Gemini quota used");
        return createMockModel();
    }

    if (!env.GEMINI_API_KEY) {
        // Keep the rest of Beacon running; only /api/ask is affected
        console.warn("Ask Beacon: GEMINI_API_KEY is not set, so questions will fail");
        return {
            async generate() {
                throw new ModelError("unavailable", "GEMINI_API_KEY is not set");
            },
        };
    }

    return createGeminiModel({
        apiKey: env.GEMINI_API_KEY,
        modelName: env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL,
    });
}
