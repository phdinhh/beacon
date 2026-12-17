import { DAYS, getCurrentTime, getOpenState, timeToMinutes } from "../../shared/openStatus.js";

const MAX_TAGS = 10;
const MAX_ID = 2147483647; // Largest value a PostgreSQL SERIAL id can hold

/** A bad argument from the model. Its message is sent back so the model can correct itself. */
class ToolInputError extends Error {}

// ---------------------------------------------------------------------------
// 1. Definitions: what the model is told about each tool.
//    These are descriptions only. The model never sees or runs our code.
// ---------------------------------------------------------------------------

const tagsParameter = {
    type: "array",
    items: { type: "string" },
    description: "Tags a place must have. A place must match all of them.",
};

export const toolDefinitions = [
    {
        type: "function",
        name: "search_places",
        description: "Finds campus places that have all of the given tags. Does not check opening hours.",
        parameters: {
            type: "object",
            properties: { tags: tagsParameter },
            required: ["tags"],
        },
    },
    {
        type: "function",
        name: "find_open_places",
        description:
            "Finds campus places that are open at a given day and time, with their closing times. " +
            "Optionally keeps only places with certain tags.",
        parameters: {
            type: "object",
            properties: {
                day: {
                    type: "string",
                    enum: DAYS,
                    description:
                        "Day of the week. Defaults to today. Times after midnight belong to the next day: " +
                        "1am on Thursday night is friday 01:00.",
                },
                time: {
                    type: "string",
                    description: "24-hour time as HH:MM, for example 22:00 for 10pm.",
                },
                tags: tagsParameter,
            },
            required: ["time"],
        },
    },
    {
        type: "function",
        name: "get_place_details",
        description: "Gets one place's name, tags and full weekly hours. Use an id returned by another tool.",
        parameters: {
            type: "object",
            properties: {
                id: { type: "integer", description: "The place's id." },
            },
            required: ["id"],
        },
    },
];

// ---------------------------------------------------------------------------
// 2. Validation: the model's arguments are untrusted input, like a form post.
//    The definitions above guide the model but do not guarantee what it sends.
// ---------------------------------------------------------------------------

function checkArgumentNames(args, allowed) {
    if (args === null || typeof args !== "object" || Array.isArray(args)) {
        throw new ToolInputError("Arguments must be an object.");
    }
    const unknown = Object.keys(args).filter((name) => !allowed.includes(name));
    if (unknown.length > 0) {
        throw new ToolInputError(
            `Unknown argument: ${unknown.join(", ")}. Allowed arguments: ${allowed.join(", ")}.`
        );
    }
}

async function validateTags(tags, places) {
    if (!Array.isArray(tags) || tags.length === 0 || tags.length > MAX_TAGS) {
        throw new ToolInputError(`"tags" must be a list of 1 to ${MAX_TAGS} tags.`);
    }
    if (!tags.every((tag) => typeof tag === "string")) {
        throw new ToolInputError('Every item in "tags" must be text.');
    }

    const cleaned = [...new Set(tags.map((tag) => tag.trim().toLowerCase()))];
    const knownTags = await places.listTags();
    const unknown = cleaned.filter((tag) => !knownTags.includes(tag));
    if (unknown.length > 0) {
        throw new ToolInputError(
            `Beacon has no data for: ${unknown.join(", ")}. Valid tags: ${knownTags.join(", ")}.`
        );
    }
    return cleaned;
}

function validateDay(day) {
    const cleaned = typeof day === "string" ? day.trim().toLowerCase() : day;
    if (!DAYS.includes(cleaned)) {
        throw new ToolInputError(`"day" must be one of: ${DAYS.join(", ")}.`);
    }
    return cleaned;
}

function validateTime(time) {
    if (typeof time !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
        throw new ToolInputError('"time" must be a 24-hour time written as HH:MM, for example 22:00.');
    }
    return time;
}

function validateId(id) {
    if (!Number.isInteger(id) || id < 1 || id > MAX_ID) {
        throw new ToolInputError('"id" must be a positive whole number.');
    }
    return id;
}

// ---------------------------------------------------------------------------
// 3. Handlers: validate, run a read-only query, return only useful fields.
// ---------------------------------------------------------------------------

const summarize = (place) => ({ id: place.id, name: place.name, tags: place.tags ?? [] });

// A Map, not a plain object, so a name like "constructor" can't match anything
const handlers = new Map([
    ["search_places", async (args, { places }) => {
        checkArgumentNames(args, ["tags"]);
        const tags = await validateTags(args.tags, places);

        const found = await places.findPlacesByTags(tags);
        return { places: found.map(summarize) };
    }],

    ["find_open_places", async (args, { places, now }) => {
        checkArgumentNames(args, ["day", "time", "tags"]);
        const day = args.day === undefined ? getCurrentTime(now).day : validateDay(args.day);
        const time = validateTime(args.time);
        const tags = args.tags === undefined ? null : await validateTags(args.tags, places);

        const candidates = tags ? await places.findPlacesByTags(tags) : await places.listPlaces();
        const open = [];
        const unknownHours = [];
        for (const place of candidates) {
            if (!place.hours) {
                unknownHours.push(summarize(place));
                continue;
            }
            const state = getOpenState(place, day, timeToMinutes(time));
            if (state.isOpen) {
                open.push({ ...summarize(place), closes: state.closesAt ?? "open 24 hours" });
            }
        }
        return { day, time, openPlaces: open, placesWithUnknownHours: unknownHours };
    }],

    ["get_place_details", async (args, { places }) => {
        checkArgumentNames(args, ["id"]);
        const id = validateId(args.id);

        const place = await places.getPlaceById(id);
        if (!place) {
            throw new ToolInputError(`No place has id ${id}. Use an id returned by another tool.`);
        }
        return { ...summarize(place), hours: place.hours ?? "unknown" };
    }],
]);

/**
 * Runs one tool the model asked for.
 *
 * Bad arguments come back as { ok: false } so the model can try again. Anything
 * else, such as the database being down, is thrown: the model can't fix that.
 *
 * @param {string} name - The tool name the model sent.
 * @param {Object} args - The arguments the model sent.
 * @param {{ places: Object, now: Date }} context
 * @returns {Promise<{ ok: boolean, data: Object }>}
 */
export async function executeTool(name, args, context) {
    const handler = handlers.get(name);
    if (!handler) {
        return {
            ok: false,
            data: { error: `Unknown tool. Available tools: ${[...handlers.keys()].join(", ")}.` },
        };
    }

    try {
        return { ok: true, data: await handler(args, context) };
    } catch (error) {
        if (error instanceof ToolInputError) {
            return { ok: false, data: { error: error.message } };
        }
        throw error;
    }
}
