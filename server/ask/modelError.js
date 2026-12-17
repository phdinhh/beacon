/**
 * A failure talking to the model, in terms the route understands.
 *
 * Both the Gemini and mock models throw this, so nothing outside geminiModel.js
 * needs to know what the SDK's own errors look like.
 */
export class ModelError extends Error {
    /**
     * @param {"quota" | "unavailable"} code - "quota" means HTTP 429.
     * @param {string} message - Detail for the server log, never shown to users.
     */
    constructor(code, message, options) {
        super(message, options);
        this.name = "ModelError";
        this.code = code;
    }
}
