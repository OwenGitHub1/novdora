import { readFile, writeFile } from "node:fs/promises";
import { createApiClient, loadConfig } from "./api.mjs";

export const CLI_VERSION = "1.0.0";

const HELP = `Novdora CLI ${CLI_VERSION}

Usage:
  novdora me [--json]
  novdora links list [--query <text>] [--tag <tag>]... [--favorite] [--limit N] [--cursor C] [--offset N] [--fields a,b] [--json]
  novdora links search <query> [--tag <tag>]... [--favorite] [--limit N] [--offset N] [--cursor C] [--fields a,b] [--json]
  novdora links get <id> [--json]
  novdora links add <url> [--title <text>] [--description <text>] [--summary <text>]
                        [--tag <tag>]... [--group <id>] [--favorite] [--json]
  novdora links update <id> [--url <url>] [--title <text>] [--description <text>]
                          [--summary <text>] [--tag <tag>]... [--group <id>|--no-group]
                          [--favorite|--no-favorite] [--json]
  novdora links delete <id> [--permanent] [--json]
  novdora links restore <id> [--json]
  novdora links batch <create|update|delete> (--items <json> | --file <path>) [--json]
  novdora groups list [--limit N] [--cursor C] [--offset N] [--fields a,b] [--json]
  novdora groups get <id> [--json]
  novdora groups links <id> [--recursive] [--limit N] [--cursor C] [--offset N] [--fields a,b] [--json]
  novdora groups create <name> [--parent <id>] [--order <n>] [--json]
  novdora groups update <id> [--name <name>] [--parent <id>|--no-parent] [--order <n>] [--json]
  novdora groups delete <id> [--delete-links] [--json]
  novdora tags list [--limit N] [--cursor C] [--offset N] [--fields a,b] [--json]
  novdora export [--gzip] [--out <path>] [--json]
  novdora sync status [--json]
  novdora webhooks list [--json]
  novdora webhooks get <id> [--json]
  novdora webhooks create <url> [--description <text>] [--event <event>]... [--disabled] [--json]
  novdora webhooks update <id> [--url <url>] [--description <text>]
                             [--event <event>]... [--enabled|--disabled] [--json]
  novdora webhooks delete <id>
  novdora webhooks test <id> [--json]
  novdora webhooks deliveries <id> [--limit N] [--cursor C] [--offset N] [--json]
  novdora webhooks replay <id> <deliveryId> [--json]
  novdora webhooks rotate-secret <id> [--json]
  novdora keys list [--json]
  novdora keys create <name> [--scope read|write]... [--expires-at <iso|ms>] [--json]
  novdora keys update <id> [--name <name>] [--scope read|write]... [--expires-at <iso|ms>] [--enabled|--disabled] [--json]
  novdora keys delete <id> [--json]
  novdora keys rotate <id> [--json]
  novdora --help | --version

Aliases: bookmarks -> links, lists -> groups.

Environment:
  NOVDORA_API_KEY         API key from Novdora Settings -> API management (required for data endpoints)
  NOVDORA_SESSION_TOKEN   Login session token (required for keys commands)
  NOVDORA_API_URL         API base URL (default: https://auth.owenonline.uk/novdora-api)
  NOVDORA_CONFIG          Config JSON path (default: ~/.config/novdora/config.json)
`;

const BOOLEAN_FLAGS = new Set([
  "json",
  "help",
  "version",
  "favorite",
  "no-favorite",
  "permanent",
  "delete-links",
  "disabled",
  "enabled",
  "no-group",
  "no-parent",
  "gzip",
  "recursive",
]);

const MULTI_FLAGS = new Set(["tag", "event", "scope"]);

function parseOptions(argv) {
  const positionals = [];
  const options = {};
  const flags = new Set();
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "-h") {
      flags.add("help");
      continue;
    }
    if (token === "-v") {
      flags.add("version");
      continue;
    }
    if (token === "-q") {
      const value = argv[++i];
      if (value === undefined) throw new Error("Option -q requires a value.");
      options.query = value;
      continue;
    }
    if (!token.startsWith("--")) {
      positionals.push(token);
      continue;
    }
    const eq = token.indexOf("=");
    const name = token.slice(2, eq === -1 ? undefined : eq);
    if (BOOLEAN_FLAGS.has(name)) {
      if (eq !== -1) {
        const value = token.slice(eq + 1).toLowerCase();
        if (["true", "1", "yes"].includes(value)) flags.add(name);
        else if (["false", "0", "no"].includes(value)) {
          flags.add(name.startsWith("no-") ? name.slice(3) : `no-${name}`);
        } else throw new Error(`Invalid boolean value for --${name}.`);
      } else {
        flags.add(name);
      }
      continue;
    }
    let value;
    if (eq !== -1) value = token.slice(eq + 1);
    else value = argv[++i];
    if (value === undefined) throw new Error(`Option --${name} requires a value.`);
    if (MULTI_FLAGS.has(name)) {
      const existing = options[name];
      options[name] = existing === undefined ? [value] : [...existing, value];
    } else {
      options[name] = value;
    }
  }
  return { positionals, options, flags };
}

function boolFlag(flags, name) {
  if (flags.has(name)) return true;
  return false;
}

function intOption(options, name) {
  if (options[name] === undefined) return undefined;
  const value = Number(options[name]);
  if (!Number.isInteger(value)) throw new Error(`Option --${name} must be an integer.`);
  return value;
}

function paginationQuery(options) {
  return {
    limit: intOption(options, "limit"),
    cursor: options.cursor,
    offset: intOption(options, "offset"),
    fields: options.fields,
  };
}

function parseExpiresAt(raw) {
  if (raw === undefined) return undefined;
  if (raw === "never" || raw === "null" || raw === "") return null;
  if (/^\d+$/.test(raw)) return Number(raw);
  const parsed = Date.parse(raw);
  if (!Number.isFinite(parsed))
    throw new UsageError("--expires-at must be a timestamp or ISO date.");
  return parsed;
}

function parseJsonItems(raw, optionName = "items") {
  if (typeof raw !== "string" || !raw.trim()) {
    throw new UsageError(`--${optionName} requires a JSON array.`);
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new UsageError(`--${optionName} must be valid JSON.`);
  }
  if (!Array.isArray(parsed)) throw new UsageError(`--${optionName} must be a JSON array.`);
  return parsed;
}

function linkLine(link) {
  const tags = link.tags?.length ? ` [${link.tags.join(", ")}]` : "";
  const star = link.favorite ? " ★" : "";
  const desc = link.description ? `\n  ${link.description}` : "";
  const summary = link.summary ? `\n  ${link.summary}` : "";
  return `${link.title || "(untitled)"}${star} — ${link.url}${tags}${desc}${summary}\n  id: ${link.id}`;
}

function groupTreeLines(groups, depth = 0) {
  const pad = "  ".repeat(depth);
  const lines = [];
  for (const group of groups) {
    const count =
      group.totalLinkCount !== undefined
        ? ` (${group.linkCount}/${group.totalLinkCount} links)`
        : group.links
          ? ` (${group.links.length} links)`
          : "";
    lines.push(`${pad}${group.name}${count} [${group.id}]`);
    if (group.links) {
      for (const link of group.links) lines.push(`${pad}  - ${link.title} — ${link.url}`);
    }
    if (group.children?.length) lines.push(...groupTreeLines(group.children, depth + 1));
  }
  return lines;
}

function printJson(stdout, value) {
  stdout(value === undefined ? "null" : JSON.stringify(value, null, 2));
}

function webhookLine(webhook) {
  const status = webhook.enabled ? "enabled" : "disabled";
  return `${webhook.id} [${status}] ${webhook.url} (${webhook.events.join(", ")}) last: ${
    webhook.lastStatus ?? "never"
  }`;
}

async function dispatch(args, api, { stdout, json }) {
  const { positionals, options, flags } = args;
  const [scopeRaw, actionRaw, ...rest] = positionals;
  const scope = scopeRaw === "bookmarks" ? "links" : scopeRaw === "lists" ? "groups" : scopeRaw;
  const action = actionRaw;

  if (scope === "me") {
    const data = await api.request("GET", "/api/v1/me");
    if (json) return printJson(stdout, data);
    const limit = data.monthlyLimit ?? data.dailyLimit;
    const used = data.usedThisMonth ?? data.usedToday;
    const remaining = data.remainingThisMonth ?? data.remainingToday;
    return stdout(
      `Plan: ${data.plan} (${data.premium ? "premium" : "free"})\n` +
        `Quota: ${used}/${limit} used this month (remaining ${remaining})\n` +
        `Rate limit: ${data.rateLimitPerSecond} req/s`,
    );
  }

  if (scope === "links") {
    if (action === "list") {
      const query = {
        q: options.query,
        tag: options.tag,
        favorite: boolFlag(flags, "favorite") ? "true" : undefined,
        ...paginationQuery(options),
      };
      const data = await api.request("GET", "/api/v1/links", { query });
      if (json) return printJson(stdout, data);
      if (Array.isArray(data.items)) {
        return stdout(data.items.map(linkLine).join("\n") || "No links.");
      }
      const lines = [];
      for (const group of data.groups ?? []) {
        lines.push(`# ${group.name} [${group.id}]`);
        for (const link of group.links) lines.push(linkLine(link));
        if (group.children?.length) lines.push(...groupTreeLines(group.children, 1));
      }
      if ((data.ungrouped ?? []).length > 0) {
        lines.push("# Ungrouped");
        for (const link of data.ungrouped) lines.push(linkLine(link));
      }
      return stdout(lines.join("\n") || "No links.");
    }
    if (action === "search") {
      const queryText = rest.join(" ").trim() || options.query || "";
      const data = await api.request("GET", "/api/v1/search", {
        query: {
          q: queryText,
          tag: options.tag,
          favorite: boolFlag(flags, "favorite") ? "true" : undefined,
          limit: intOption(options, "limit"),
          offset: intOption(options, "offset"),
          cursor: options.cursor,
          fields: options.fields,
        },
      });
      if (json) return printJson(stdout, data);
      const links = data.links ?? data.items ?? [];
      return stdout(
        links.length === 0
          ? "No matching links."
          : links.map(linkLine).join("\n\n") +
              `\n\n${data.meta.count} of ${data.meta.total} result(s)`,
      );
    }
    if (action === "get") {
      if (!rest[0]) throw new UsageError("links get requires a link id.");
      const data = await api.request("GET", `/api/v1/links/${encodeURIComponent(rest[0])}`);
      if (json) return printJson(stdout, data);
      return stdout(linkLine(data.link));
    }
    if (action === "add") {
      const url = rest[0];
      if (!url) throw new UsageError("links add requires a URL.");
      const body = {
        url,
        ...(options.title !== undefined ? { title: options.title } : {}),
        ...(options.description !== undefined ? { description: options.description } : {}),
        ...(options.summary !== undefined ? { summary: options.summary } : {}),
        ...(options.tag !== undefined ? { tags: options.tag } : {}),
        ...(options.group !== undefined ? { groupId: options.group } : {}),
        ...(boolFlag(flags, "favorite") ? { favorite: true } : {}),
      };
      const data = await api.request("POST", "/api/v1/links", { body });
      if (json) return printJson(stdout, data);
      return stdout(`Created link ${data.link.id}\n${linkLine(data.link)}`);
    }
    if (action === "update") {
      if (!rest[0]) throw new UsageError("links update requires a link id.");
      const body = {};
      if (options.url !== undefined) body.url = options.url;
      if (options.title !== undefined) body.title = options.title;
      if (options.description !== undefined) body.description = options.description;
      if (options.summary !== undefined) body.summary = options.summary;
      if (options.tag !== undefined) body.tags = options.tag;
      if (flags.has("no-group")) body.groupId = null;
      else if (options.group !== undefined) body.groupId = options.group;
      if (flags.has("favorite")) body.favorite = true;
      if (flags.has("no-favorite")) body.favorite = false;
      if (Object.keys(body).length === 0)
        throw new UsageError("links update needs at least one field.");
      const data = await api.request("PATCH", `/api/v1/links/${encodeURIComponent(rest[0])}`, {
        body,
      });
      if (json) return printJson(stdout, data);
      return stdout(`Updated link ${data.link.id}\n${linkLine(data.link)}`);
    }
    if (action === "delete") {
      if (!rest[0]) throw new UsageError("links delete requires a link id.");
      const permanent = boolFlag(flags, "permanent");
      const data = await api.request("DELETE", `/api/v1/links/${encodeURIComponent(rest[0])}`, {
        query: permanent ? { permanent: "true" } : undefined,
      });
      if (json) return printJson(stdout, data);
      return stdout(
        `Deleted link ${data.id}${data.permanent ? " permanently" : " (moved to trash)"}.`,
      );
    }
    if (action === "restore") {
      if (!rest[0]) throw new UsageError("links restore requires a link id.");
      const data = await api.request(
        "POST",
        `/api/v1/links/${encodeURIComponent(rest[0])}/restore`,
      );
      if (json) return printJson(stdout, data);
      return stdout(`Restored link ${data.link.id}\n${linkLine(data.link)}`);
    }
    if (action === "batch") {
      const kind = (rest[0] ?? "").toLowerCase();
      const methods = { create: "POST", update: "PATCH", delete: "DELETE" };
      if (!methods[kind]) {
        throw new UsageError("links batch requires create, update or delete.");
      }
      let items;
      if (options.file !== undefined) {
        const raw = await readFile(options.file, "utf8");
        items = parseJsonItems(raw, "file");
      } else {
        items = parseJsonItems(options.items, "items");
      }
      const data = await api.request(methods[kind], "/api/v1/links/batch", {
        body: { items },
      });
      if (json) return printJson(stdout, data);
      return stdout(
        `Batch ${kind}: ${data.succeeded}/${data.total} succeeded, ${data.failed} failed.`,
      );
    }
  }

  if (scope === "groups") {
    if (action === "list") {
      const data = await api.request("GET", "/api/v1/groups", {
        query: paginationQuery(options),
      });
      if (json) return printJson(stdout, data);
      if (Array.isArray(data.items)) {
        return stdout(
          data.items.map((group) => `${group.name} [${group.id}]`).join("\n") || "No groups.",
        );
      }
      return stdout(groupTreeLines(data.groups ?? []).join("\n") || "No groups.");
    }
    if (action === "get") {
      if (!rest[0]) throw new UsageError("groups get requires a group id.");
      const data = await api.request("GET", `/api/v1/groups/${encodeURIComponent(rest[0])}`);
      if (json) return printJson(stdout, data);
      return stdout(groupTreeLines([data.group]).join("\n"));
    }
    if (action === "links") {
      if (!rest[0]) throw new UsageError("groups links requires a group id.");
      const data = await api.request("GET", `/api/v1/groups/${encodeURIComponent(rest[0])}/links`, {
        query: {
          recursive: boolFlag(flags, "recursive") ? "true" : undefined,
          ...paginationQuery(options),
        },
      });
      if (json) return printJson(stdout, data);
      const links = data.links ?? data.items ?? [];
      return stdout(links.map(linkLine).join("\n") || "No links.");
    }
    if (action === "create") {
      const name = rest.join(" ").trim();
      if (!name) throw new UsageError("groups create requires a name.");
      const body = {
        name,
        ...(options.parent !== undefined ? { parentId: options.parent } : {}),
        ...(options.order !== undefined ? { order: intOption(options, "order") } : {}),
      };
      const data = await api.request("POST", "/api/v1/groups", { body });
      if (json) return printJson(stdout, data);
      return stdout(`Created group ${data.group.id}: ${data.group.name}`);
    }
    if (action === "update") {
      if (!rest[0]) throw new UsageError("groups update requires a group id.");
      const body = {};
      if (options.name !== undefined) body.name = options.name;
      if (flags.has("no-parent")) body.parentId = null;
      else if (options.parent !== undefined) body.parentId = options.parent;
      if (options.order !== undefined) body.order = intOption(options, "order");
      if (Object.keys(body).length === 0)
        throw new UsageError("groups update needs at least one field.");
      const data = await api.request("PATCH", `/api/v1/groups/${encodeURIComponent(rest[0])}`, {
        body,
      });
      if (json) return printJson(stdout, data);
      return stdout(`Updated group ${data.group.id}: ${data.group.name}`);
    }
    if (action === "delete") {
      if (!rest[0]) throw new UsageError("groups delete requires a group id.");
      const data = await api.request("DELETE", `/api/v1/groups/${encodeURIComponent(rest[0])}`, {
        query: boolFlag(flags, "delete-links") ? { deleteLinks: "true" } : undefined,
      });
      if (json) return printJson(stdout, data);
      return stdout(
        `Deleted ${data.deletedGroups} group(s); moved ${data.movedLinks} link(s), soft-deleted ${data.deletedLinks} link(s).`,
      );
    }
  }

  if (scope === "tags" && action === "list") {
    const data = await api.request("GET", "/api/v1/tags", {
      query: paginationQuery(options),
    });
    if (json) return printJson(stdout, data);
    const tags = data.tags ?? data.items ?? [];
    return stdout(
      tags.length ? tags.map((tag) => `${tag.tag}\t${tag.count}`).join("\n") : "No tags.",
    );
  }

  if (scope === "export") {
    const gzip = boolFlag(flags, "gzip") || action === "gzip";
    if (gzip) {
      const bytes = await api.requestBinary("GET", "/api/v1/export", {
        query: { format: "json.gz" },
      });
      if (options.out) {
        await writeFile(options.out, bytes);
        return stdout(`Wrote ${bytes.byteLength} bytes to ${options.out}`);
      }
      return stdout(Buffer.from(bytes).toString("base64"));
    }
    const data = await api.request("GET", "/api/v1/export");
    if (options.out) {
      await writeFile(options.out, JSON.stringify(data, null, 2));
      return stdout(`Wrote export to ${options.out}`);
    }
    return printJson(stdout, data);
  }

  if (scope === "sync" && action === "status") {
    const data = await api.request("GET", "/api/v1/sync/status");
    if (json) return printJson(stdout, data);
    return stdout(
      `Last synced: ${data.lastSyncedAt} (revision ${data.revision})\n` +
        `Links: ${data.links}, groups: ${data.groups}, deleted: ${data.deletedLinks}\n` +
        `Snapshot: ${data.bytes} bytes${data.compressed ? " (compressed)" : ""}`,
    );
  }

  if (scope === "keys") {
    if (action === "list") {
      const data = await api.request("GET", "/api/me/api-keys", { session: true });
      if (json) return printJson(stdout, data);
      const keys = data.keys ?? [];
      return stdout(
        keys
          .map(
            (key) =>
              `${key.id} ${key.primary ? "*" : " "} ${key.name} [${(key.scopes ?? []).join(",")}] ${
                key.disabled ? "disabled" : "active"
              }`,
          )
          .join("\n") || "No API keys.",
      );
    }
    if (action === "create") {
      const name = rest.join(" ").trim();
      if (!name) throw new UsageError("keys create requires a name.");
      const scopes =
        options.scope !== undefined
          ? options.scope.map((itemScope) => String(itemScope).trim())
          : undefined;
      const expiresAt = parseExpiresAt(options["expires-at"]);
      const data = await api.request("POST", "/api/me/api-keys", {
        session: true,
        body: {
          name,
          ...(scopes !== undefined ? { scopes } : {}),
          ...(expiresAt !== undefined ? { expiresAt } : {}),
        },
      });
      if (json) return printJson(stdout, data);
      return stdout(
        `Created API key ${data.key.id} (${(data.key.scopes ?? []).join(",")})\n` +
          `Secret (shown once): ${data.key.secret}`,
      );
    }
    if (action === "update") {
      if (!rest[0]) throw new UsageError("keys update requires a key id.");
      const body = {};
      if (options.name !== undefined) body.name = options.name;
      if (options.scope !== undefined) body.scopes = options.scope;
      if (options["expires-at"] !== undefined) {
        body.expiresAt = parseExpiresAt(options["expires-at"]);
      }
      if (flags.has("enabled") && !flags.has("disabled")) body.disabled = false;
      if (flags.has("disabled") && !flags.has("enabled")) body.disabled = true;
      if (Object.keys(body).length === 0) {
        throw new UsageError("keys update needs at least one field.");
      }
      const data = await api.request("PATCH", `/api/me/api-keys/${encodeURIComponent(rest[0])}`, {
        session: true,
        body,
      });
      if (json) return printJson(stdout, data);
      return stdout(`Updated API key ${data.key.id}: ${data.key.name}`);
    }
    if (action === "delete") {
      if (!rest[0]) throw new UsageError("keys delete requires a key id.");
      const data = await api.request("DELETE", `/api/me/api-keys/${encodeURIComponent(rest[0])}`, {
        session: true,
      });
      if (json) return printJson(stdout, data);
      return stdout(`Revoked API key ${rest[0]}.`);
    }
    if (action === "rotate") {
      if (!rest[0]) throw new UsageError("keys rotate requires a key id.");
      const data = await api.request(
        "POST",
        `/api/me/api-keys/${encodeURIComponent(rest[0])}/rotate`,
        { session: true },
      );
      if (json) return printJson(stdout, data);
      return stdout(`Rotated API key ${data.key.id}\nNew secret (shown once): ${data.key.secret}`);
    }
  }

  if (scope === "webhooks") {
    if (action === "list") {
      const data = await api.request("GET", "/api/v1/webhooks");
      if (json) return printJson(stdout, data);
      return stdout(data.webhooks.map(webhookLine).join("\n") || "No webhooks.");
    }
    if (action === "get") {
      if (!rest[0]) throw new UsageError("webhooks get requires a webhook id.");
      const data = await api.request("GET", `/api/v1/webhooks/${encodeURIComponent(rest[0])}`);
      if (json) return printJson(stdout, data);
      return stdout(webhookLine(data.webhook));
    }
    if (action === "create") {
      if (!rest[0]) throw new UsageError("webhooks create requires a URL.");
      const body = {
        url: rest[0],
        ...(options.description !== undefined ? { description: options.description } : {}),
        ...(options.event !== undefined ? { events: options.event } : {}),
        ...(boolFlag(flags, "disabled") ? { enabled: false } : {}),
      };
      const data = await api.request("POST", "/api/v1/webhooks", { body });
      if (json) return printJson(stdout, data);
      return stdout(
        `Created webhook ${data.webhook.id}\n${webhookLine(data.webhook)}\n` +
          `Secret (shown once): ${data.webhook.secret}`,
      );
    }
    if (action === "update") {
      if (!rest[0]) throw new UsageError("webhooks update requires a webhook id.");
      const body = {};
      if (options.url !== undefined) body.url = options.url;
      if (options.description !== undefined) body.description = options.description;
      if (options.event !== undefined) body.events = options.event;
      if (flags.has("enabled") && !flags.has("disabled")) body.enabled = true;
      if (flags.has("disabled") && !flags.has("enabled")) body.enabled = false;
      if (Object.keys(body).length === 0)
        throw new UsageError("webhooks update needs at least one field.");
      const data = await api.request("PATCH", `/api/v1/webhooks/${encodeURIComponent(rest[0])}`, {
        body,
      });
      if (json) return printJson(stdout, data);
      return stdout(`Updated webhook ${data.webhook.id}`);
    }
    if (action === "delete") {
      if (!rest[0]) throw new UsageError("webhooks delete requires a webhook id.");
      const data = await api.request("DELETE", `/api/v1/webhooks/${encodeURIComponent(rest[0])}`);
      if (json) return printJson(stdout, data);
      return stdout(`Deleted webhook ${rest[0]}.`);
    }
    if (action === "test") {
      if (!rest[0]) throw new UsageError("webhooks test requires a webhook id.");
      const data = await api.request(
        "POST",
        `/api/v1/webhooks/${encodeURIComponent(rest[0])}/test`,
      );
      if (json) return printJson(stdout, data);
      return stdout(
        `Test delivery ${data.delivered ? "succeeded" : "failed"} (HTTP ${
          data.delivery.statusCode ?? "none"
        }${data.delivery.error ? `, ${data.delivery.error}` : ""}).`,
      );
    }
    if (action === "deliveries") {
      if (!rest[0]) throw new UsageError("webhooks deliveries requires a webhook id.");
      const data = await api.request(
        "GET",
        `/api/v1/webhooks/${encodeURIComponent(rest[0])}/deliveries`,
        {
          query: paginationQuery(options),
        },
      );
      if (json) return printJson(stdout, data);
      return stdout(
        data.deliveries
          .map(
            (delivery) =>
              `${new Date(delivery.createdAt).toISOString()} ${delivery.event} ${delivery.status} HTTP ${
                delivery.statusCode ?? "-"
              }${delivery.error ? ` (${delivery.error})` : ""}`,
          )
          .join("\n") || "No deliveries.",
      );
    }
    if (action === "replay") {
      if (!rest[0] || !rest[1]) {
        throw new UsageError("webhooks replay requires a webhook id and delivery id.");
      }
      const data = await api.request(
        "POST",
        `/api/v1/webhooks/${encodeURIComponent(rest[0])}/deliveries/${encodeURIComponent(rest[1])}/replay`,
      );
      if (json) return printJson(stdout, data);
      return stdout(
        `Replayed delivery as ${data.delivery?.id ?? "new delivery"} (${
          data.delivered ? "delivered" : "queued"
        }).`,
      );
    }
    if (action === "rotate-secret") {
      if (!rest[0]) throw new UsageError("webhooks rotate-secret requires a webhook id.");
      const data = await api.request(
        "POST",
        `/api/v1/webhooks/${encodeURIComponent(rest[0])}/rotate-secret`,
      );
      if (json) return printJson(stdout, data);
      return stdout(
        `Rotated secret for ${data.webhook.id}\nNew secret (shown once): ${data.webhook.secret}`,
      );
    }
  }

  throw new UsageError(`Unknown command: ${positionals.join(" ") || "(none)"}\n\n${HELP}`);
}

export class UsageError extends Error {
  constructor(message) {
    super(message);
    this.name = "UsageError";
  }
}

export async function runCli(
  argv,
  {
    env = process.env,
    stdout = (line) => {
      process.stdout.write(`${line}\n`);
    },
    stderr = (line) => {
      process.stderr.write(`${line}\n`);
    },
    fetchImpl = globalThis.fetch,
  } = {},
) {
  let parsed;
  try {
    parsed = parseOptions(argv);
  } catch (error) {
    stderr(`Error: ${error instanceof Error ? error.message : String(error)}`);
    return 2;
  }
  if (
    parsed.flags.has("version") ||
    (parsed.flags.has("help") && parsed.positionals.length === 0)
  ) {
    if (parsed.flags.has("version")) stdout(CLI_VERSION);
    else stdout(HELP);
    return 0;
  }
  if (parsed.flags.has("help")) {
    stdout(HELP);
    return 0;
  }
  if (parsed.positionals.length === 0) {
    stdout(HELP);
    return 0;
  }
  try {
    const config = await loadConfig(env);
    const api = createApiClient({ ...config, fetchImpl });
    await dispatch(parsed, api, { stdout, json: parsed.flags.has("json") });
    return 0;
  } catch (error) {
    if (error instanceof UsageError) {
      stderr(`Error: ${error.message}`);
      return 2;
    }
    if (error?.name === "CliApiError") {
      const suffix = error.retryAfterSeconds ? ` (retry after ${error.retryAfterSeconds}s)` : "";
      stderr(`API error ${error.status || "network"} [${error.code}]: ${error.message}${suffix}`);
      return 1;
    }
    stderr(`Error: ${error instanceof Error ? error.message : String(error)}`);
    return 1;
  }
}
