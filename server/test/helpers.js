import { places as sampleData } from "../data/places.js";

/** The places service's methods, backed by sample data instead of PostgreSQL. */
export function createFakePlaces(data = sampleData) {
    return {
        listPlaces: async () => data,
        findPlacesByTags: async (tags) =>
            data.filter((place) => tags.every((tag) => place.tags.includes(tag))),
        getPlaceById: async (id) => data.find((place) => place.id === id) ?? null,
        listTags: async () => [...new Set(data.flatMap((place) => place.tags))].sort(),
    };
}

/** A model that gives these replies in order and records what it was sent. */
export function createScriptedModel(replies) {
    const requests = [];
    return {
        requests,
        async generate(request) {
            // Copy the history, because the loop keeps adding to the same array
            requests.push({ ...request, history: [...request.history] });
            return replies[requests.length - 1];
        },
    };
}

// Thursday 17 December 2026, 3pm in Los Angeles
export const THURSDAY_3PM = new Date("2026-12-17T23:00:00Z");
