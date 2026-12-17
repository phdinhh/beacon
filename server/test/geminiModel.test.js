import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { createGeminiModel } from "../ask/geminiModel.js";
import { toolDefinitions } from "../ask/tools.js";

// Runs the real SDK against a local server, so no request reaches Google
async function startFakeGemini(t, status, responseBody) {
    const requests = [];
    const server = http.createServer(async (req, res) => {
        let body = "";
        for await (const chunk of req) body += chunk;
        requests.push({ url: req.url, body: JSON.parse(body) });
        res.writeHead(status, { "Content-Type": "application/json" });
        res.end(JSON.stringify(responseBody));
    });
    server.listen(0, "127.0.0.1");
    await new Promise((resolve) => server.once("listening", resolve));
    t.after(() => {
        server.close();
        server.closeAllConnections();
    });

    const model = createGeminiModel({
        apiKey: "test-key",
        modelName: "test-model",
        baseUrl: `http://127.0.0.1:${server.address().port}`,
    });
    const generate = () => model.generate({
        systemInstruction: "Be brief.",
        history: [{ type: "user_input", content: [{ type: "text", text: "Hi" }] }],
        tools: toolDefinitions,
        toolChoice: "any",
    });
    return { requests, generate };
}

test("sends the request we expect and reads back tool requests", async (t) => {
    const call = { type: "function_call", id: "1", name: "search_places", arguments: { tags: ["study"] } };
    const { requests, generate } = await startFakeGemini(t, 200, {
        id: "i1", object: "interaction", status: "requires_action", steps: [call],
    });

    const reply = await generate();
    assert.deepEqual(reply.steps, [call]);
    assert.equal(reply.text, "");

    const { url, body } = requests[0];
    assert.match(url, /\/interactions$/);
    assert.equal(body.model, "test-model");
    assert.equal(body.store, false);
    assert.equal(body.system_instruction, "Be brief.");
    assert.equal(body.generation_config.tool_choice, "any");
    assert.deepEqual(body.tools, toolDefinitions);
});

test("reads back the answer text", async (t) => {
    const { generate } = await startFakeGemini(t, 200, {
        id: "i1", object: "interaction", status: "completed",
        steps: [{ type: "model_output", content: [{ type: "text", text: "Geisel Library." }] }],
    });
    assert.equal((await generate()).text, "Geisel Library.");
});

for (const [status, code] of [[429, "quota"], [503, "unavailable"], [400, "unavailable"]]) {
    test(`HTTP ${status} becomes "${code}" and is not retried`, async (t) => {
        const { requests, generate } = await startFakeGemini(t, status, {
            error: { code: status, message: "nope", status: "ERROR" },
        });
        await assert.rejects(generate(), { name: "ModelError", code });
        assert.equal(requests.length, 1);
    });
}
