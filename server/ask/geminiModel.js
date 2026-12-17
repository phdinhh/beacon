import { GoogleGenAI } from "@google/genai";
import { ModelError } from "./modelError.js";

const REQUEST_TIMEOUT_MS = 20000;
// Includes the model's thinking, so it's well above what a short answer needs.
// Too low and the model can be cut off before it answers.
const MAX_OUTPUT_TOKENS = 2048;

/**
 * Sends the conversation to Gemini. This is the only file that uses the SDK.
 *
 * @param {Object} options
 * @param {string} options.apiKey
 * @param {string} options.modelName
 * @param {string} [options.baseUrl] - Lets tests use a local server instead of Google.
 */
export function createGeminiModel({ apiKey, modelName, baseUrl }) {
    const ai = new GoogleGenAI({
        apiKey,
        ...(baseUrl && { httpOptions: { baseUrl } }),
    });

    return {
        async generate({ systemInstruction, history, tools, toolChoice }) {
            let interaction;
            try {
                interaction = await ai.interactions.create(
                    {
                        model: modelName,
                        system_instruction: systemInstruction,
                        input: history,
                        tools,
                        store: false, // Google keeps no copy to resume from; loop.js holds the history
                        generation_config: {
                            tool_choice: toolChoice,
                            thinking_level: "low",
                            max_output_tokens: MAX_OUTPUT_TOKENS,
                        },
                    },
                    // The SDK retries up to 4 times by default, which would use up free quota
                    { timeout: REQUEST_TIMEOUT_MS, maxRetries: 0 }
                );
            } catch (error) {
                const code = error.status === 429 ? "quota" : "unavailable";
                throw new ModelError(code, `Gemini request failed: ${error.message}`, { cause: error });
            }

            return { steps: interaction.steps ?? [], text: interaction.output_text ?? "" };
        },
    };
}
