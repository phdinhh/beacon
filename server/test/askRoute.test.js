import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import { createModelFromEnv } from "../ask/createModel.js";
import { createAskRouter } from "../routes/ask.js";
import { createFakePlaces } from "./helpers.js";

/** Starts the route on a free port and returns a function that asks it questions. */
async function startServer(t, { model = createModelFromEnv({ ASK_MODE: "mock" }), places = createFakePlaces() } = {}) {
    const app = express();
    app.use(express.json());
    app.use("/api/ask", createAskRouter({ model, places }));
    const server = app.listen(0, "127.0.0.1");
    await new Promise((resolve) => server.once("listening", resolve));
    t.after(() => {
        server.close();
        server.closeAllConnections();
    });

    return async (body) => {
        const response = await fetch(`http://127.0.0.1:${server.address().port}/api/ask`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
        return { status: response.status, body: await response.json() };
    };
}

test("answers a question in mock mode", async (t) => {
    const post = await startServer(t);
    const { status, body } = await post({ question: "What's open after 10pm?" });
    assert.equal(status, 200);
    assert.match(body.answer, /Sixth Market/);
});

test("rejects missing, blank, non-text and overlong questions", async (t) => {
    const post = await startServer(t);
    for (const question of [undefined, "   ", 42, "x".repeat(301)]) {
        assert.equal((await post({ question })).status, 400);
    }
});

test("a Gemini quota error becomes a friendly 429", async (t) => {
    const post = await startServer(t);
    const { status, body } = await post({ question: "quota" });
    assert.equal(status, 429);
    assert.match(body.message, /try again in a minute/);
});

test("the sixth question in a minute is rate limited", async (t) => {
    const post = await startServer(t);
    for (let i = 0; i < 5; i++) {
        assert.equal((await post({ question: "where can I print?" })).status, 200);
    }
    const { status, body } = await post({ question: "where can I print?" });
    assert.equal(status, 429);
    assert.match(body.message, /try again in a minute/);
});

test("a missing API key gives a 503 without leaking why", async (t) => {
    const post = await startServer(t, { model: createModelFromEnv({}) });
    const { status, body } = await post({ question: "what's open?" });
    assert.equal(status, 503);
    assert.doesNotMatch(body.message, /GEMINI/);
});

test("a database failure gives a 500 without leaking details", async (t) => {
    const places = { ...createFakePlaces(), listTags: async () => { throw new Error("secret detail"); } };
    const post = await startServer(t, { places });
    const { status, body } = await post({ question: "what's open?" });
    assert.equal(status, 500);
    assert.doesNotMatch(body.message, /secret/);
});
