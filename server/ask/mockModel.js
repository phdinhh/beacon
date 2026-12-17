import { ModelError } from "./modelError.js";

// Builds replies in the same shape Gemini uses
export const toolRequest = (name, args, id = `mock-${name}`) => ({
    steps: [{ type: "function_call", id, name, arguments: args }],
    text: "",
});
export const textReply = (text) => ({
    steps: [{ type: "model_output", content: [{ type: "text", text }] }],
    text,
});

const listNames = (places) => places.map((place) => place.name).join(", ") || "none";
const describeOpen = (data) =>
    data.openPlaces.map((place) => `${place.name} (closes: ${place.closes})`).join(", ") || "none";

// Each script is a list of turns. A turn receives the results of the tools run
// so far, so mock answers contain real data from your database.
const scripts = [
    {
        // Shows an invalid argument: "outlets" isn't a tag, so the model has to adapt
        matches: /outlet/i,
        turns: [
            () => toolRequest("search_places", { tags: ["outlets"] }),
            () => toolRequest("find_open_places", { time: "22:00" }),
            (results) => textReply(
                `[Mock] Beacon doesn't have information about outlets. Open at 10pm: ${describeOpen(results[1])}.`
            ),
        ],
    },
    {
        // Shows chaining: the second tool uses an id from the first tool's result
        matches: /hours|details/i,
        turns: [
            () => toolRequest("search_places", { tags: ["study"] }),
            (results) => toolRequest("get_place_details", { id: results[0].places[0]?.id ?? 1 }),
            (results) => textReply(
                `[Mock] ${results[1].name} on Monday: ${JSON.stringify(results[1].hours?.monday)}.`
            ),
        ],
    },
    {
        matches: /open/i,
        turns: [
            () => toolRequest("find_open_places", { time: "22:00" }),
            (results) => textReply(`[Mock] Open at 10pm: ${describeOpen(results[0])}.`),
        ],
    },
    {
        matches: /print|study/i,
        turns: [
            () => toolRequest("search_places", { tags: ["printing"] }),
            (results) => textReply(`[Mock] Places with printing: ${listNames(results[0].places)}.`),
        ],
    },
    {
        // Anything else
        matches: /./s,
        turns: [
            () => toolRequest("search_places", { tags: ["study"] }),
            () => textReply(
                "[Mock] No script matches that question. Try one with: outlets, hours, open, printing, or quota."
            ),
        ],
    },
];

/**
 * A stand-in for Gemini that follows the scripts above and uses no API quota.
 * Ask something containing "quota" to see the friendly 429 message.
 */
export function createMockModel() {
    return {
        async generate({ history }) {
            const question = history[0].content[0].text;
            if (/quota/i.test(question)) {
                throw new ModelError("quota", "Mock quota error");
            }

            const results = history
                .filter((step) => step.type === "function_result")
                .map((step) => JSON.parse(step.result[0].text));
            const script = scripts.find(({ matches }) => matches.test(question));

            // Each mock turn makes one tool call, so the number of results is the turn number
            return script.turns[results.length](results);
        },
    };
}
