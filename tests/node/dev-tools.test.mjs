import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import {
  NovdoraApiError,
  NovdoraClient,
  NovdoraConfigurationError,
} from "../../packages/sdk-ts/dist/index.js";
import { runCli } from "../../packages/cli/lib/cli.mjs";
import { TOOLS, createMcpHandler } from "../../packages/mcp/lib/mcp.mjs";

const jsonResponse = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", ...headers },
  });

test("TypeScript SDK sends REST requests, unwraps responses and maps errors", async () => {
  const calls = [];
  const fetchImpl = async (input, init = {}) => {
    const url = new URL(String(input));
    const method = init.method ?? "GET";
    const headers = init.headers ?? {};
    calls.push({
      url,
      method,
      headers,
      body: init.body ? JSON.parse(String(init.body)) : undefined,
    });
    if (url.pathname === "/api/v1/links" && method === "POST") {
      return jsonResponse(
        { link: { id: "l_new", title: "A", url: "https://example.com/a" } },
        201,
      );
    }
    if (url.pathname === "/api/v1/links") {
      return jsonResponse({
        groups: [],
        ungrouped: [],
        meta: { groups: 0, links: 0, generatedAt: "" },
      });
    }
    return jsonResponse({ error: "rate_limited", message: "Too many requests." }, 429, {
      "retry-after": "2",
    });
  };
  const client = new NovdoraClient({
    apiKey: "test_api_key",
    baseUrl: "https://api.test/",
    fetch: fetchImpl,
  });

  const link = await client.createLink({
    url: "https://example.com/a?utm_source=x",
    title: "A",
    tags: ["one", "two"],
  });
  assert.equal(link.id, "l_new");
  assert.equal(calls[0].url.toString(), "https://api.test/api/v1/links");
  assert.equal(calls[0].headers["X-API-Key"], "test_api_key");
  assert.equal(calls[0].headers["Content-Type"], "application/json");
  assert.deepEqual(calls[0].body, {
    url: "https://example.com/a?utm_source=x",
    title: "A",
    tags: ["one", "two"],
  });

  await client.listLinks({ tags: ["one", "two"], favorite: true });
  assert.equal(calls[1].url.search, "?tag=one&tag=two&favorite=true");

  await assert.rejects(
    () => client.getLink("l_1"),
    (error) => {
      assert.ok(error instanceof NovdoraApiError);
      assert.equal(error.status, 429);
      assert.equal(error.code, "rate_limited");
      assert.equal(error.retryAfterSeconds, 2);
      return true;
    },
  );
  assert.throws(() => new NovdoraClient({ apiKey: "  " }), NovdoraConfigurationError);
});

test("CLI maps commands to REST requests and reports configuration errors", async () => {
  const calls = [];
  const fetchImpl = async (input, init = {}) => {
    const url = new URL(String(input));
    const method = init.method ?? "GET";
    const headers = init.headers ?? {};
    calls.push({
      url,
      method,
      headers,
      body: init.body ? JSON.parse(String(init.body)) : undefined,
    });
    if (url.pathname === "/api/v1/search") {
      return jsonResponse({
        links: [
          {
            id: "l_1",
            title: "Design System",
            url: "https://example.com/design",
            description: "",
            groupId: null,
            tags: ["ui"],
            favorite: false,
            order: 0,
            source: "manual",
            createdAt: 1,
            updatedAt: 1,
          },
        ],
        meta: { total: 1, count: 1, limit: 5, offset: 0, generatedAt: "" },
      });
    }
    if (url.pathname === "/api/v1/links/l_1") {
      return jsonResponse({
        link: { id: "l_1", title: "Updated", url: "https://example.com/design" },
      });
    }
    return jsonResponse({});
  };
  const missingConfig = path.join(
    mkdtempSync(path.join(tmpdir(), "novdora-cli-")),
    "missing.json",
  );
  async function invoke(argv, env = {}) {
    const out = [];
    const err = [];
    const code = await runCli(argv, {
      env: {
        NOVDORA_API_KEY: "test_api_key",
        NOVDORA_API_URL: "https://api.test",
        NOVDORA_CONFIG: missingConfig,
        ...env,
      },
      stdout: (line) => out.push(line),
      stderr: (line) => err.push(line),
      fetchImpl,
    });
    return { code, out: out.join("\n"), err: err.join("\n") };
  }

  const help = await invoke(["--help"]);
  assert.equal(help.code, 0);
  assert.match(help.out, /novdora/);

  const search = await invoke([
    "links",
    "search",
    "design",
    "--tag",
    "ui",
    "--limit",
    "5",
    "--json",
  ]);
  assert.equal(search.code, 0);
  assert.deepEqual(
    JSON.parse(search.out).links.map((link) => link.id),
    ["l_1"],
  );
  assert.equal(calls[0].url.pathname, "/api/v1/search");
  assert.equal(calls[0].method, "GET");
  assert.equal(calls[0].url.searchParams.get("q"), "design");
  assert.equal(calls[0].url.searchParams.get("tag"), "ui");
  assert.equal(calls[0].url.searchParams.get("limit"), "5");
  assert.equal(calls[0].headers["X-API-Key"], "test_api_key");

  const update = await invoke([
    "links",
    "update",
    "l_1",
    "--no-group",
    "--favorite",
    "--json",
  ]);
  assert.equal(update.code, 0);
  assert.equal(calls[1].method, "PATCH");
  assert.deepEqual(calls[1].body, { groupId: null, favorite: true });

  const missing = await invoke(["me"], { NOVDORA_API_KEY: "" });
  assert.equal(missing.code, 1);
  assert.match(missing.err, /missing_api_key/);
});

test("MCP handler initializes, lists tools and calls search_links", async () => {
  assert.equal(TOOLS.length, 25);
  const lines = [];
  const output = { write: (chunk) => lines.push(chunk) };
  const client = {
    request: async (method, requestPath, options) => {
      assert.equal(method, "GET");
      assert.equal(requestPath, "/api/v1/search");
      assert.equal(options.query.q, "design");
      assert.equal(options.query.limit, 5);
      return { links: [], meta: { total: 0 } };
    },
  };
  const handler = createMcpHandler({ client, output });

  await handler.handle({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: { protocolVersion: "2024-11-05" },
  });
  const init = JSON.parse(lines.at(-1));
  assert.deepEqual(init.result, {
    protocolVersion: "2024-11-05",
    capabilities: { tools: {} },
    serverInfo: { name: "novdora-mcp", version: "1.0.0" },
    instructions:
      "Novdora is a private bookmark/link library. Use search_links or list_links before creating duplicates; create_link strips tracking parameters.",
  });

  await handler.handle({ jsonrpc: "2.0", method: "notifications/initialized" });
  assert.equal(lines.length, 1);

  await handler.handle({ jsonrpc: "2.0", id: 2, method: "tools/list" });
  const names = JSON.parse(lines.at(-1)).result.tools.map((tool) => tool.name);
  assert.ok(names.includes("search_links"));
  assert.ok(names.includes("replay_webhook_delivery"));

  await handler.handle({
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: { name: "search_links", arguments: { query: "design", limit: 5 } },
  });
  const call = JSON.parse(lines.at(-1));
  assert.equal(call.result.isError, false);
  assert.equal(call.result.structuredContent.meta.total, 0);
});
