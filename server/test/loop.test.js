import test from "node:test";
import assert from "node:assert/strict";
import { askBeacon, MAX_ANSWER_LENGTH, MAX_TOOL_CALLS } from "../ask/loop.js";
import { createMockModel, textReply, toolRequest } from "../ask/mockModel.js";
import { createFakePlaces, createScriptedModel, THURSDAY_3PM } from "./helpers.js";

const ask = (question, model) =>
    askBeacon({ question, model, places: createFakePlaces(), now: THURSDAY_3PM });
const resultsIn = (request) => request.history.filter((step) => step.type === "function_result");

test("mock mode: filters by time and tag in one call", async () => {
    const { answer, toolCalls } = await ask("What's open after 10pm with outlets?", createMockModel());
    assert.deepEqual(toolCalls, [{ name: "find_open_places", ok: true }]);
    assert.match(answer, /Geisel Library \(2nd Floor East\)/);
    assert.doesNotMatch(answer, /Sixth Market/);
});

test("mock mode: the parking question recovers from an invalid tag", async () => {
    const { answer, toolCalls } = await ask("What's open late with parking?", createMockModel());
    assert.deepEqual(toolCalls, [
        { name: "search_places", ok: false },
        { name: "find_open_places", ok: true },
    ]);
    assert.match(answer, /doesn't have information about parking/);
    assert.match(answer, /Geisel Library/);
});

test("mock mode: one tool's result feeds the next", async () => {
    const { answer, toolCalls } = await ask("Show me the hours", createMockModel());
    assert.deepEqual(toolCalls.map(({ name }) => name), ["search_places", "get_place_details"]);
    assert.match(answer, /Geisel Library/);
});

test("mock mode: every other script finishes", async () => {
    for (const question of ["what's open?", "where can I print?", "hello"]) {
        const { answer } = await ask(question, createMockModel());
        assert.match(answer, /^\[Mock\]/);
    }
});

test("the model's steps go back unchanged, followed by the matching result", async () => {
    const first = toolRequest("search_places", { tags: ["study"] }, "call-1");
    first.steps.unshift({ type: "thought", signature: "opaque" });
    const model = createScriptedModel([first, textReply("Geisel Library.")]);

    const { answer } = await ask("Where can I study?", model);
    assert.equal(answer, "Geisel Library.");

    const [question, thought, call, result] = model.requests[1].history;
    assert.equal(question.content[0].text, "Where can I study?");
    assert.equal(thought, first.steps[0]);
    assert.equal(call, first.steps[1]);
    assert.equal(result.call_id, "call-1");
    assert.equal(result.is_error, false);
    assert.match(result.result[0].text, /Geisel Library/);
});

test("a tool is required first, then optional", async () => {
    const model = createScriptedModel([toolRequest("search_places", { tags: ["study"] }), textReply("Done")]);
    await ask("Where can I study?", model);
    assert.deepEqual(model.requests.map(({ toolChoice }) => toolChoice), ["any", "auto"]);
    assert.match(model.requests[0].systemInstruction, /thursday 15:00/);
});

test("several tool requests in one reply each get a result", async () => {
    const both = {
        steps: [
            ...toolRequest("search_places", { tags: ["study"] }, "a").steps,
            ...toolRequest("get_place_details", { id: 3 }, "b").steps,
        ],
        text: "",
    };
    const model = createScriptedModel([both, textReply("Done")]);
    await ask("Compare them", model);
    assert.deepEqual(resultsIn(model.requests[1]).map((step) => step.call_id), ["a", "b"]);
});

test("a model that never stops asking is cut off after the cap", async () => {
    const replies = Array.from({ length: 20 }, (_, i) =>
        toolRequest("search_places", { tags: ["study"] }, `call-${i}`));
    const model = createScriptedModel(replies);

    const { answer, toolCalls } = await ask("Loop forever", model);
    assert.equal(toolCalls.length, MAX_TOOL_CALLS);
    assert.equal(model.requests.length, MAX_TOOL_CALLS + 1);
    assert.equal(model.requests.at(-1).toolChoice, "none");
    assert.match(answer, /couldn't come up with an answer/);
});

test("requests over the cap in one reply are refused but still get results", async () => {
    const many = {
        steps: Array.from({ length: 7 }, (_, i) =>
            toolRequest("search_places", { tags: ["study"] }, `call-${i}`).steps[0]),
        text: "",
    };
    const model = createScriptedModel([many, textReply("Done")]);
    const { toolCalls } = await ask("Everything", model);

    assert.equal(toolCalls.length, MAX_TOOL_CALLS);
    const results = resultsIn(model.requests[1]);
    assert.equal(results.length, 7);
    assert.equal(results.filter((step) => step.is_error).length, 2);
});

test("an answer given before any tool ran is discarded", async () => {
    const { answer } = await ask("Where is the gym?", createScriptedModel([textReply("Made-up Gym")]));
    assert.doesNotMatch(answer, /Made-up Gym/);
});

test("long answers are shortened and empty ones get a fallback", async () => {
    const tool = toolRequest("search_places", { tags: ["study"] });
    const long = await ask("Long", createScriptedModel([tool, textReply("x".repeat(5000))]));
    assert.equal(long.answer.length, MAX_ANSWER_LENGTH);
    const empty = await ask("Empty", createScriptedModel([tool, textReply("  ")]));
    assert.match(empty.answer, /couldn't come up with an answer/);
});
