export const MCP_VERSION = "1.0.0";
export const PROTOCOL_VERSION = "2024-11-05";

const linkInputProperties = {
  title: { type: "string", description: "Optional title; derived from the URL when omitted." },
  description: { type: "string", description: "Optional note/description." },
  summary: { type: "string", description: "Optional summary shown in search and reader UI." },
  tags: {
    oneOf: [{ type: "array", items: { type: "string" } }, { type: "string" }],
    description: "Tags; array or comma-separated string.",
  },
  groupId: { type: ["string", "null"], description: "Target group id, or null for ungrouped." },
  favorite: { type: "boolean", description: "Whether the link is favorited." },
};

export const TOOLS = [
  {
    name: "search_links",
    description:
      "Search the user's Novdora links by title, URL, description, summary or tags. Supports tag AND filtering, favorites and pagination.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Text query." },
        tags: { type: "array", items: { type: "string" }, description: "Required tags (AND)." },
        favorite: { type: "boolean", description: "Filter favorites when true." },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: 200,
          description: "Page size (default 50).",
        },
        offset: { type: "integer", minimum: 0, description: "Pagination offset." },
        cursor: { type: "string", description: "Opaque nextCursor from a previous page." },
        fields: {
          oneOf: [
            { type: "string", description: "Comma-separated field projection." },
            { type: "array", items: { type: "string" } },
          ],
          description: "Optional response field projection.",
        },
      },
    },
  },
  {
    name: "list_links",
    description:
      "List active links as a group tree, or as a paginated flat list when limit/cursor is supplied. Supports text/tag/favorite filters and field projection.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string" },
        tags: { type: "array", items: { type: "string" } },
        favorite: { type: "boolean" },
        limit: { type: "integer", minimum: 1, maximum: 200 },
        offset: { type: "integer", minimum: 0 },
        cursor: { type: "string" },
        fields: {
          oneOf: [{ type: "string" }, { type: "array", items: { type: "string" } }],
        },
      },
    },
  },
  {
    name: "get_link",
    description: "Fetch a single active link by id.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" } },
      required: ["id"],
    },
  },
  {
    name: "create_link",
    description:
      "Save a link to Novdora. Tracking query parameters are stripped and duplicate active URLs are rejected.",
    inputSchema: {
      type: "object",
      properties: {
        url: { type: "string", description: "HTTP(S) URL to save." },
        ...linkInputProperties,
      },
      required: ["url"],
    },
  },
  {
    name: "update_link",
    description:
      "Update an existing link's URL, title, description, summary, tags, group or favorite state.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" },
        url: { type: "string" },
        ...linkInputProperties,
      },
      required: ["id"],
    },
  },
  {
    name: "delete_link",
    description: "Move a link to the trash, or permanently delete it when permanent is true.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" },
        permanent: { type: "boolean", description: "Permanently remove instead of soft delete." },
      },
      required: ["id"],
    },
  },
  {
    name: "restore_link",
    description: "Restore a soft-deleted link from the trash.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" } },
      required: ["id"],
    },
  },
  {
    name: "list_groups",
    description:
      "List the user's group tree with direct and total link counts, or a paginated flat list when limit/cursor is supplied.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "integer", minimum: 1, maximum: 200 },
        offset: { type: "integer", minimum: 0 },
        cursor: { type: "string" },
        fields: { oneOf: [{ type: "string" }, { type: "array", items: { type: "string" } }] },
      },
    },
  },
  {
    name: "list_group_links",
    description:
      "List links in a group, optionally recursive, with pagination and field projection.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" },
        recursive: { type: "boolean" },
        limit: { type: "integer", minimum: 1, maximum: 200 },
        offset: { type: "integer", minimum: 0 },
        cursor: { type: "string" },
        fields: { oneOf: [{ type: "string" }, { type: "array", items: { type: "string" } }] },
      },
      required: ["id"],
    },
  },
  {
    name: "get_group",
    description: "Get one group with its links and child groups.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" } },
      required: ["id"],
    },
  },
  {
    name: "create_group",
    description: "Create a group under the root or a parent group.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string" },
        parentId: { type: ["string", "null"] },
        order: { type: "number" },
      },
      required: ["name"],
    },
  },
  {
    name: "update_group",
    description: "Rename, move or reorder a group.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" },
        name: { type: "string" },
        parentId: { type: ["string", "null"] },
        order: { type: "number" },
      },
      required: ["id"],
    },
  },
  {
    name: "delete_group",
    description:
      "Delete a group and its descendant groups. Links are moved to the deleted root's parent unless deleteLinks is true.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" },
        deleteLinks: { type: "boolean", description: "Soft-delete links in the removed groups." },
      },
      required: ["id"],
    },
  },
  {
    name: "list_tags",
    description: "List all tags with usage counts, with optional pagination and field projection.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "integer", minimum: 1, maximum: 200 },
        offset: { type: "integer", minimum: 0 },
        cursor: { type: "string" },
        fields: { oneOf: [{ type: "string" }, { type: "array", items: { type: "string" } }] },
      },
    },
  },
  {
    name: "get_account",
    description:
      "Get the API account's plan, scopes, monthly quota/usage and per-second rate limit.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "batch_create_links",
    description:
      "Create up to 100 links in one request. Quota is charged per item; failures are reported per item without rolling back successes.",
    inputSchema: {
      type: "object",
      properties: {
        items: {
          type: "array",
          maxItems: 100,
          items: {
            type: "object",
            properties: {
              url: { type: "string" },
              ...linkInputProperties,
            },
            required: ["url"],
          },
        },
      },
      required: ["items"],
    },
  },
  {
    name: "batch_update_links",
    description:
      "Update up to 100 links in one request. Each item needs an id plus fields to patch; failures are reported per item.",
    inputSchema: {
      type: "object",
      properties: {
        items: {
          type: "array",
          maxItems: 100,
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              ...linkInputProperties,
            },
            required: ["id"],
          },
        },
      },
      required: ["items"],
    },
  },
  {
    name: "batch_delete_links",
    description:
      "Soft-delete up to 100 links in one request. Each item needs an id; failures are reported per item.",
    inputSchema: {
      type: "object",
      properties: {
        items: {
          type: "array",
          maxItems: 100,
          items: {
            type: "object",
            properties: { id: { type: "string" } },
            required: ["id"],
          },
        },
      },
      required: ["items"],
    },
  },
  {
    name: "export_data",
    description:
      "Export the account's full JSON data (groups, links, tags, account and metadata). Use the REST API with format=json.gz for gzip.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "sync_status",
    description:
      "Return cloud sync status: last sync time, revision, link/group counts, deleted count and snapshot size.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_webhooks",
    description: "List configured webhooks for this account.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "create_webhook",
    description:
      "Create a signed webhook subscription. The response contains the one-time HMAC secret.",
    inputSchema: {
      type: "object",
      properties: {
        url: { type: "string" },
        description: { type: "string" },
        events: {
          type: "array",
          items: {
            type: "string",
            enum: [
              "link.created",
              "link.updated",
              "link.deleted",
              "link.restored",
              "group.created",
              "group.updated",
              "group.deleted",
              "sync.updated",
            ],
          },
        },
        enabled: { type: "boolean" },
      },
      required: ["url"],
    },
  },
  {
    name: "delete_webhook",
    description: "Delete a webhook subscription by id.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" } },
      required: ["id"],
    },
  },
  {
    name: "list_webhook_deliveries",
    description: "List webhook delivery attempts with optional pagination.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" },
        limit: { type: "integer", minimum: 1, maximum: 200 },
        offset: { type: "integer", minimum: 0 },
        cursor: { type: "string" },
      },
      required: ["id"],
    },
  },
  {
    name: "replay_webhook_delivery",
    description:
      "Replay a failed webhook delivery, creating a new delivery with the same event id and payload.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" },
        deliveryId: { type: "string" },
      },
      required: ["id", "deliveryId"],
    },
  },
];

function requireString(args, key) {
  if (!args || typeof args[key] !== "string" || !args[key].trim()) {
    throw new Error(`Argument "${key}" is required.`);
  }
  return args[key].trim();
}

function enc(value) {
  return encodeURIComponent(value);
}

export async function callTool(client, name, args = {}) {
  const pagination = {
    ...(args.limit !== undefined ? { limit: args.limit } : {}),
    ...(args.cursor !== undefined ? { cursor: args.cursor } : {}),
    ...(args.offset !== undefined ? { offset: args.offset } : {}),
    ...(args.fields !== undefined ? { fields: args.fields } : {}),
  };
  switch (name) {
    case "search_links":
      return client.request("GET", "/api/v1/search", {
        query: {
          q: args.query,
          tag: args.tags,
          favorite: args.favorite === true ? "true" : undefined,
          limit: args.limit,
          offset: args.offset,
          ...(args.cursor !== undefined ? { cursor: args.cursor } : {}),
          ...(args.fields !== undefined ? { fields: args.fields } : {}),
        },
      });
    case "list_links":
      return client.request("GET", "/api/v1/links", {
        query: {
          q: args.query,
          tag: args.tags,
          favorite: args.favorite === true ? "true" : undefined,
          ...pagination,
        },
      });
    case "get_link":
      return client.request("GET", `/api/v1/links/${enc(requireString(args, "id"))}`);
    case "create_link": {
      const url = requireString(args, "url");
      const body = {
        url,
        ...(args.title !== undefined ? { title: args.title } : {}),
        ...(args.description !== undefined ? { description: args.description } : {}),
        ...(args.summary !== undefined ? { summary: args.summary } : {}),
        ...(args.tags !== undefined ? { tags: args.tags } : {}),
        ...(args.groupId !== undefined ? { groupId: args.groupId } : {}),
        ...(args.favorite !== undefined ? { favorite: args.favorite } : {}),
      };
      return client.request("POST", "/api/v1/links", { body });
    }
    case "update_link": {
      const id = requireString(args, "id");
      const body = {};
      for (const key of ["url", "title", "description", "summary", "tags", "groupId", "favorite"]) {
        if (args[key] !== undefined) body[key] = args[key];
      }
      return client.request("PATCH", `/api/v1/links/${enc(id)}`, { body });
    }
    case "delete_link": {
      const id = requireString(args, "id");
      return client.request("DELETE", `/api/v1/links/${enc(id)}`, {
        query: args.permanent === true ? { permanent: "true" } : undefined,
      });
    }
    case "restore_link":
      return client.request("POST", `/api/v1/links/${enc(requireString(args, "id"))}/restore`);
    case "list_groups":
      return client.request("GET", "/api/v1/groups", { query: pagination });
    case "list_group_links":
      return client.request("GET", `/api/v1/groups/${enc(requireString(args, "id"))}/links`, {
        query: {
          recursive: args.recursive === true ? "true" : undefined,
          ...pagination,
        },
      });
    case "get_group":
      return client.request("GET", `/api/v1/groups/${enc(requireString(args, "id"))}`);
    case "create_group":
      return client.request("POST", "/api/v1/groups", {
        body: {
          name: requireString(args, "name"),
          ...(args.parentId !== undefined ? { parentId: args.parentId } : {}),
          ...(args.order !== undefined ? { order: args.order } : {}),
        },
      });
    case "update_group": {
      const id = requireString(args, "id");
      const body = {};
      if (args.name !== undefined) body.name = args.name;
      if (args.parentId !== undefined) body.parentId = args.parentId;
      if (args.order !== undefined) body.order = args.order;
      return client.request("PATCH", `/api/v1/groups/${enc(id)}`, { body });
    }
    case "delete_group": {
      const id = requireString(args, "id");
      return client.request("DELETE", `/api/v1/groups/${enc(id)}`, {
        query: args.deleteLinks === true ? { deleteLinks: "true" } : undefined,
      });
    }
    case "list_tags":
      return client.request("GET", "/api/v1/tags", { query: pagination });
    case "get_account":
      return client.request("GET", "/api/v1/me");
    case "batch_create_links":
      return client.request("POST", "/api/v1/links/batch", {
        body: { items: args.items },
      });
    case "batch_update_links":
      return client.request("PATCH", "/api/v1/links/batch", {
        body: { items: args.items },
      });
    case "batch_delete_links":
      return client.request("DELETE", "/api/v1/links/batch", {
        body: { items: args.items },
      });
    case "export_data":
      return client.request("GET", "/api/v1/export");
    case "sync_status":
      return client.request("GET", "/api/v1/sync/status");
    case "list_webhooks":
      return client.request("GET", "/api/v1/webhooks");
    case "create_webhook":
      return client.request("POST", "/api/v1/webhooks", {
        body: {
          url: requireString(args, "url"),
          ...(args.description !== undefined ? { description: args.description } : {}),
          ...(args.events !== undefined ? { events: args.events } : {}),
          ...(args.enabled !== undefined ? { enabled: args.enabled } : {}),
        },
      });
    case "delete_webhook":
      return client.request("DELETE", `/api/v1/webhooks/${enc(requireString(args, "id"))}`);
    case "list_webhook_deliveries":
      return client.request(
        "GET",
        `/api/v1/webhooks/${enc(requireString(args, "id"))}/deliveries`,
        {
          query: {
            limit: args.limit,
            cursor: args.cursor,
            offset: args.offset,
          },
        },
      );
    case "replay_webhook_delivery":
      return client.request(
        "POST",
        `/api/v1/webhooks/${enc(requireString(args, "id"))}/deliveries/${enc(requireString(args, "deliveryId"))}/replay`,
      );
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

export function sendMessage(output, message) {
  output.write(`${JSON.stringify(message)}\n`);
}

export function createMcpHandler({ client, output }) {
  async function handle(message) {
    if (!message || typeof message !== "object" || message.jsonrpc !== "2.0") {
      const id = message && typeof message === "object" ? (message.id ?? null) : null;
      sendMessage(output, {
        jsonrpc: "2.0",
        id,
        error: { code: -32600, message: "Invalid Request" },
      });
      return;
    }
    const { id, method, params } = message;
    const isNotification = id === undefined || id === null;
    if (method === "notifications/initialized" || method?.startsWith("notifications/")) return;
    if (isNotification) return;

    const reply = (result) => sendMessage(output, { jsonrpc: "2.0", id, result });
    const fail = (code, text) =>
      sendMessage(output, { jsonrpc: "2.0", id, error: { code, message: text } });

    if (method === "initialize") {
      const requested =
        params && typeof params.protocolVersion === "string" && params.protocolVersion
          ? params.protocolVersion
          : PROTOCOL_VERSION;
      reply({
        protocolVersion: requested,
        capabilities: { tools: {} },
        serverInfo: { name: "novdora-mcp", version: MCP_VERSION },
        instructions:
          "Novdora is a private bookmark/link library. Use search_links or list_links before creating duplicates; create_link strips tracking parameters.",
      });
      return;
    }
    if (method === "ping") {
      reply({});
      return;
    }
    if (method === "tools/list") {
      reply({ tools: TOOLS });
      return;
    }
    if (method === "tools/call") {
      const toolName = params?.name;
      const args = params?.arguments ?? {};
      if (typeof toolName !== "string" || !TOOLS.some((tool) => tool.name === toolName)) {
        fail(-32602, `Unknown tool: ${String(toolName)}`);
        return;
      }
      try {
        const data = await callTool(client, toolName, args);
        reply({
          content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
          structuredContent: data,
          isError: false,
        });
      } catch (error) {
        const text =
          error?.name === "McpApiError"
            ? `Novdora API error ${error.status || "network"} [${error.code}]: ${error.message}`
            : error instanceof Error
              ? error.message
              : String(error);
        reply({ content: [{ type: "text", text }], isError: true });
      }
      return;
    }
    if (method === "resources/list") {
      reply({ resources: [] });
      return;
    }
    if (method === "prompts/list") {
      reply({ prompts: [] });
      return;
    }
    fail(-32601, `Method not found: ${String(method)}`);
  }
  return { handle };
}
