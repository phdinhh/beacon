import test from "node:test";
import assert from "node:assert/strict";
import { executeTool, toolDefinitions } from "../ask/tools.js";
import { createFakePlaces, THURSDAY_3PM } from "./helpers.js";

const context = { places: createFakePlaces(), now: THURSDAY_3PM };
const names = (places) => places.map((place) => place.name);

test("search_places needs every tag and ignores case", async () => {
    const result = await executeTool("search_places", { tags: ["Study", " printing "] }, context);
    assert.equal(result.ok, true);
    assert.deepEqual(names(result.data.places), ["Geisel Library (2nd Floor East)", "Geisel Library"]);

    const none = await executeTool("search_places", { tags: ["study", "snacks"] }, context);
    assert.deepEqual(none.data.places, []);
});

test("an unknown tag returns an error listing the valid ones", async () => {
    const result = await executeTool("search_places", { tags: ["parking"] }, context);
    assert.equal(result.ok, false);
    assert.match(result.data.error, /no data for: parking/);
    assert.match(result.data.error, /printing/);
});

test("find_open_places defaults to today and includes closing times", async () => {
    const result = await executeTool("find_open_places", { time: "22:00" }, context);
    assert.equal(result.data.day, "thursday");
    assert.deepEqual(
        result.data.openPlaces.map(({ name, closes }) => [name, closes]),
        [
            ["Geisel Library (2nd Floor East)", "open 24 hours"],
            ["Geisel Library", "00:00"],
            ["Sixth Market", "02:00"],
        ]
    );
});

test("find_open_places accepts a day and tags", async () => {
    const args = { day: "friday", time: "19:00", tags: ["snacks"] };
    const result = await executeTool("find_open_places", args, context);
    assert.deepEqual(names(result.data.openPlaces), ["Sixth Market"]);
});

test("places without hours are reported separately, not as closed", async () => {
    const places = createFakePlaces([{ id: 9, name: "New Cafe", tags: ["snacks"], hours: null }]);
    const result = await executeTool("find_open_places", { time: "12:00" }, { ...context, places });
    assert.deepEqual(result.data.openPlaces, []);
    assert.deepEqual(names(result.data.placesWithUnknownHours), ["New Cafe"]);
});

test("get_place_details returns hours but not the image", async () => {
    const result = await executeTool("get_place_details", { id: 3 }, context);
    assert.equal(result.data.name, "Sixth Market");
    assert.equal(result.data.hours.friday.close, "20:00");
    assert.equal("image" in result.data, false);
});

const invalidCalls = [
    ["search_places", {}],
    ["search_places", { tags: [] }],
    ["search_places", { tags: "study" }],
    ["search_places", { tags: [42] }],
    ["search_places", { tags: Array(11).fill("study") }],
    ["search_places", { tags: ["study"], limit: 5 }],
    ["search_places", null],
    ["find_open_places", {}],
    ["find_open_places", { time: "10pm" }],
    ["find_open_places", { time: "24:00" }],
    ["find_open_places", { time: "22:00", day: "someday" }],
    ["get_place_details", { id: "1; DROP TABLE places" }],
    ["get_place_details", { id: 1.5 }],
    ["get_place_details", { id: 0 }],
    ["get_place_details", { id: 99999999999 }],
    ["get_place_details", { id: 999 }],
    ["delete_place", { id: 1 }],
    ["constructor", {}],
];
for (const [name, args] of invalidCalls) {
    test(`rejects ${name} ${JSON.stringify(args).slice(0, 50)}`, async () => {
        const result = await executeTool(name, args, context);
        assert.equal(result.ok, false);
        assert.ok(result.data.error.length > 0);
    });
}

test("invalid arguments never reach a place query", async () => {
    const fail = () => assert.fail("a query ran");
    const places = {
        ...createFakePlaces(), listPlaces: fail, findPlacesByTags: fail, getPlaceById: fail,
    };
    await executeTool("search_places", { tags: ["parking"] }, { ...context, places });
    await executeTool("find_open_places", { time: "late" }, { ...context, places });
    await executeTool("get_place_details", { id: "1" }, { ...context, places });
});

test("a database failure is thrown, not shown to the model", async () => {
    const places = { ...createFakePlaces(), listPlaces: async () => { throw new Error("db down"); } };
    await assert.rejects(executeTool("find_open_places", { time: "12:00" }, { ...context, places }), /db down/);
});

test("every defined tool has a handler", async () => {
    for (const { name } of toolDefinitions) {
        const result = await executeTool(name, {}, context);
        assert.doesNotMatch(result.data.error, /Unknown tool/);
    }
});
