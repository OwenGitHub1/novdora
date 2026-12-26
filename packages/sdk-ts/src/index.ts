/*! Novdora SDK 1.0.0 | MIT */

export type Link = {
  id: string;
  title: string;
  url: string;
  description: string;
  summary?: string;
  groupId: string | null;
  tags: string[];
  favorite: boolean;
  order: number;
  source: string;
  createdAt: number;
  updatedAt: number;
};

export type Group = {
  id: string;
  name: string;
  parentId: string | null;
  order: number;
  createdAt: number;
  updatedAt: number;
};

export type GroupTreeNode = Group & {
  links: Link[];
  children: GroupTreeNode[];
};

export type GroupCountNode = Group & {
  linkCount: number;
  totalLinkCount: number;
  children: GroupCountNode[];
};

export type PageQuery = {
  limit?: number;
  cursor?: string;
  offset?: number;
  fields?: string | string[];
};

export type PageMeta = {
  total: number;
  count: number;
  limit: number;
  offset: number;
  generatedAt: string;
  [key: string]: unknown;
};

export type PageEnvelope<T> = {
  items: T[];
  nextCursor: string | null;
  meta: PageMeta;
};

export type LinkListQuery = {
  q?: string;
  /** Tags are matched with AND semantics; arrays become repeated `tag` params. */
  tags?: string | string[];
  favorite?: boolean;
} & PageQuery;

export type LinkList = {
  groups?: GroupTreeNode[];
  ungrouped?: Link[];
  items?: Link[];
  nextCursor?: string | null;
  meta: PageMeta & { groups: number; links: number };
};

export type SearchQuery = LinkListQuery & {
  limit?: number;
  offset?: number;
};

export type SearchResult = {
  links: Link[];
  items?: Link[];
  nextCursor?: string | null;
  meta: PageMeta;
};

export type GroupList = {
  groups?: GroupCountNode[];
  items?: GroupCountNode[];
  nextCursor?: string | null;
  meta: PageMeta & { groups: number; links: number };
};

export type GroupLinksResult = {
  group: Group;
  recursive: boolean;
  links?: Link[];
  items?: Link[];
  nextCursor?: string | null;
  meta?: PageMeta;
};

export type TagList = {
  tags?: TagCount[];
  items?: TagCount[];
  nextCursor?: string | null;
  meta: PageMeta & { groups: number; links: number };
};

export type BatchItemResult = {
  index: number;
  ok: boolean;
  link?: Link;
  id?: string;
  permanent?: boolean;
  error?: string;
  details?: Record<string, unknown>;
};

export type BatchResult = {
  total: number;
  succeeded: number;
  failed: number;
  results: BatchItemResult[];
};

export type ExportData = {
  exportedAt: string;
  formatVersion: number;
  account: { userId: string; plan: string; premium: boolean };
  groups: Group[];
  links: Link[];
  tags: TagCount[];
  meta: Record<string, unknown>;
};

export type SyncStatus = {
  lastSyncedAt: string;
  revision: number;
  snapshotVersion: number;
  links: number;
  groups: number;
  deletedLinks: number;
  bytes: number;
  compressed: boolean;
  generatedAt: string;
};

export type ApiKeyScope = "read" | "write";

export type ApiKeyInfo = {
  id: string;
  name: string;
  hint: string;
  scopes: ApiKeyScope[];
  primary: boolean;
  createdAt: number;
  updatedAt: number;
  expiresAt: number | null;
  disabled: boolean;
  disabledAt: number | null;
  lastUsedAt: number | null;
};

export type ApiKeyState = {
  plan: string;
  premium: boolean;
  monthlyLimit: number;
  usedThisMonth: number;
  remainingThisMonth: number;
  resetAt: string;
  resetSeconds: number;
  maxKeys: number;
  rateLimitPerSecond: number;
  /** Legacy aliases mirroring the monthly quota fields. */
  dailyLimit: number;
  usedToday: number;
  remainingToday: number;
  key: ApiKeyInfo | null;
  keys: ApiKeyInfo[];
};

export type CreateLinkInput = {
  url: string;
  title?: string;
  description?: string;
  summary?: string;
  tags?: string[] | string;
  groupId?: string | null;
  favorite?: boolean;
};

export type UpdateLinkInput = Partial<CreateLinkInput>;

export type CreateGroupInput = {
  name: string;
  parentId?: string | null;
  order?: number;
};

export type UpdateGroupInput = Partial<CreateGroupInput>;

export type DeleteLinkResult = { id: string; permanent: boolean };

export type DeleteGroupResult = {
  id: string;
  deletedGroups: number;
  movedLinks: number;
  deletedLinks: number;
};

export type TagCount = { tag: string; count: number };

export type AccountInfo = {
  userId: string;
  plan: "free" | "monthly" | "yearly" | "lifetime";
  premium: boolean;
  scopes?: Array<"read" | "write">;
  monthlyLimit?: number;
  usedThisMonth?: number;
  remainingThisMonth?: number;
  resetAt?: string;
  /** Legacy aliases mirroring the monthly quota fields. */
  dailyLimit: number;
  rateLimitPerSecond: number;
  usedToday: number;
  remainingToday: number;
  generatedAt: string;
};

export type WebhookEvent =
  | "link.created"
  | "link.updated"
  | "link.deleted"
  | "link.restored"
  | "group.created"
  | "group.updated"
  | "group.deleted"
  | "sync.updated";

export type Webhook = {
  id: string;
  url: string;
  description: string;
  events: WebhookEvent[];
  enabled: boolean;
  createdAt: number;
  updatedAt: number;
  lastTriggeredAt: number | null;
  lastStatus: "delivered" | "failed" | null;
  failureCount: number;
  /** Returned only from create and rotate-secret responses. */
  secret?: string;
};

export type CreateWebhookInput = {
  url: string;
  description?: string;
  events?: WebhookEvent[];
  enabled?: boolean;
};

export type UpdateWebhookInput = Partial<CreateWebhookInput>;

export type WebhookDelivery = {
  id: string;
  webhookId: string;
  event: string;
  eventId?: string | null;
  url: string;
  status: "delivered" | "failed";
  statusCode: number | null;
  error: string | null;
  attempts: number;
  durationMs: number;
  createdAt: number;
  deliveredAt: number | null;
  replayOf?: string | null;
};

export type WebhookDeliveryList = {
  deliveries: WebhookDelivery[];
  items: WebhookDelivery[];
  nextCursor: string | null;
  meta: Record<string, unknown>;
};

export type WebhookTestResult = {
  delivered: boolean;
  delivery: WebhookDelivery;
};

export type NovdoraClientOptions = {
  apiKey: string;
  /** Login session token for account-scoped API key management methods. */
  sessionToken?: string;
  baseUrl?: string;
  fetch?: typeof globalThis.fetch;
  headers?: Record<string, string>;
  timeoutMs?: number;
};

export class NovdoraApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: Record<string, unknown>;
  readonly retryAfterSeconds: number | null;

  constructor(status: number, body: Record<string, unknown>) {
    const code = typeof body.error === "string" ? body.error : `http_${status}`;
    const message =
      typeof body.message === "string" && body.message
        ? body.message
        : code || `Novdora API request failed with HTTP ${status}`;
    super(message);
    this.name = "NovdoraApiError";
    this.status = status;
    this.code = code;
    this.details = body;
    const retryAfter = Number(body.retryAfter ?? body.retry_after ?? Number.NaN);
    this.retryAfterSeconds = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : null;
  }
}

export class NovdoraConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NovdoraConfigurationError";
  }
}

export type RequestOptions = {
  query?: Record<string, unknown>;
  body?: unknown;
};

function buildQuery(query: Record<string, unknown> | undefined): URLSearchParams {
  const params = new URLSearchParams();
  if (!query) return params;
  for (const [key, raw] of Object.entries(query)) {
    if (raw === undefined || raw === null || raw === "") continue;
    const paramName = key === "tags" ? "tag" : key;
    const values = Array.isArray(raw) ? raw : [raw];
    for (const value of values) {
      if (value === undefined || value === null || value === "") continue;
      if (typeof value === "boolean") params.append(paramName, value ? "true" : "false");
      else if (typeof value === "string" || typeof value === "number") {
        params.append(paramName, String(value));
      }
    }
  }
  return params;
}

export class NovdoraClient {
  private readonly apiKey: string;
  private readonly sessionToken: string | undefined;
  private readonly baseUrl: string;
  private readonly fetchImpl: typeof globalThis.fetch;
  private readonly defaultHeaders: Record<string, string>;
  private readonly timeoutMs: number | undefined;

  constructor(options: NovdoraClientOptions) {
    if (!options || typeof options.apiKey !== "string" || !options.apiKey.trim()) {
      throw new NovdoraConfigurationError("NovdoraClient requires an API key.");
    }
    this.apiKey = options.apiKey.trim();
    this.sessionToken =
      typeof options.sessionToken === "string" && options.sessionToken.trim()
        ? options.sessionToken.trim()
        : undefined;
    this.baseUrl = (options.baseUrl || "https://auth.owenonline.uk/novdora-api").replace(
      /\/+$/,
      "",
    );
    this.fetchImpl = options.fetch ?? globalThis.fetch;
    if (typeof this.fetchImpl !== "function") {
      throw new NovdoraConfigurationError("A fetch implementation is required.");
    }
    this.defaultHeaders = options.headers ? { ...options.headers } : {};
    this.timeoutMs = options.timeoutMs;
  }

  private async requestWithHeaders<T>(
    method: string,
    path: string,
    options: RequestOptions,
    authHeaders: Record<string, string>,
  ): Promise<T> {
    const params = buildQuery(options.query);
    const queryString = params.toString();
    const url = `${this.baseUrl}${path.startsWith("/") ? path : `/${path}`}${
      queryString ? `?${queryString}` : ""
    }`;
    const headers: Record<string, string> = {
      Accept: "application/json",
      ...authHeaders,
      ...this.defaultHeaders,
    };
    const init: RequestInit = { method, headers };
    if (options.body !== undefined) {
      headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(options.body);
    }
    if (this.timeoutMs && this.timeoutMs > 0) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeoutMs);
      init.signal = controller.signal;
      try {
        return await this.send<T>(url, init);
      } finally {
        clearTimeout(timer);
      }
    }
    return this.send<T>(url, init);
  }

  private request<T>(method: string, path: string, options: RequestOptions = {}): Promise<T> {
    return this.requestWithHeaders(method, path, options, { "X-API-Key": this.apiKey });
  }

  private sessionRequest<T>(
    method: string,
    path: string,
    options: RequestOptions = {},
  ): Promise<T> {
    if (!this.sessionToken) {
      throw new NovdoraConfigurationError(
        "API key management requires a login session token (sessionToken).",
      );
    }
    return this.requestWithHeaders(method, path, options, {
      Authorization: `Bearer ${this.sessionToken}`,
    });
  }

  private async requestBinary(path: string, options: RequestOptions = {}): Promise<Uint8Array> {
    const params = buildQuery(options.query);
    const queryString = params.toString();
    const url = `${this.baseUrl}${path.startsWith("/") ? path : `/${path}`}${
      queryString ? `?${queryString}` : ""
    }`;
    const response = await this.openResponse(url, {
      method: "GET",
      headers: { Accept: "*/*", "X-API-Key": this.apiKey, ...this.defaultHeaders },
    });
    if (!response.ok) {
      const text = await response.text();
      let body: Record<string, unknown> = {};
      try {
        const parsed: unknown = text ? JSON.parse(text) : {};
        if (parsed && typeof parsed === "object") body = parsed as Record<string, unknown>;
      } catch {
        body = {};
      }
      const error = new NovdoraApiError(response.status, body);
      const retryAfterHeader = response.headers?.get?.("retry-after");
      if (error.retryAfterSeconds === null && retryAfterHeader && /^\d+$/.test(retryAfterHeader)) {
        Object.defineProperty(error, "retryAfterSeconds", {
          value: Number(retryAfterHeader),
          enumerable: true,
        });
      }
      throw error;
    }
    return new Uint8Array(await response.arrayBuffer());
  }

  private async openResponse(url: string, init: RequestInit): Promise<Response> {
    try {
      return await this.fetchImpl(url, init);
    } catch (cause) {
      if (cause instanceof Error && cause.name === "AbortError") throw cause;
      throw new Error(
        `Novdora API network error: ${cause instanceof Error ? cause.message : String(cause)}`,
        { cause },
      );
    }
  }

  private async send<T>(url: string, init: RequestInit): Promise<T> {
    const response = await this.openResponse(url, init);
    const text = await response.text();
    let body: Record<string, unknown> = {};
    if (text) {
      try {
        const parsed: unknown = JSON.parse(text);
        if (parsed && typeof parsed === "object") body = parsed as Record<string, unknown>;
      } catch {
        body = {};
      }
    }
    if (!response.ok) {
      const error = new NovdoraApiError(response.status, body);
      const retryAfterHeader = response.headers?.get?.("retry-after");
      if (error.retryAfterSeconds === null && retryAfterHeader && /^\d+$/.test(retryAfterHeader)) {
        Object.defineProperty(error, "retryAfterSeconds", {
          value: Number(retryAfterHeader),
          enumerable: true,
        });
      }
      throw error;
    }
    return body as T;
  }

  getMe(): Promise<AccountInfo> {
    return this.request<AccountInfo>("GET", "/api/v1/me");
  }

  listLinks(query: LinkListQuery = {}): Promise<LinkList> {
    return this.request<LinkList>("GET", "/api/v1/links", { query });
  }

  async getLink(id: string): Promise<Link> {
    const data = await this.request<{ link: Link }>(
      "GET",
      `/api/v1/links/${encodeURIComponent(id)}`,
    );
    return data.link;
  }

  async searchLinks(query: SearchQuery = {}): Promise<SearchResult> {
    return this.request<SearchResult>("GET", "/api/v1/search", { query });
  }

  async createLink(input: CreateLinkInput): Promise<Link> {
    const data = await this.request<{ link: Link }>("POST", "/api/v1/links", { body: input });
    return data.link;
  }

  async updateLink(id: string, patch: UpdateLinkInput): Promise<Link> {
    const data = await this.request<{ link: Link }>(
      "PATCH",
      `/api/v1/links/${encodeURIComponent(id)}`,
      { body: patch },
    );
    return data.link;
  }

  async deleteLink(id: string, options: { permanent?: boolean } = {}): Promise<DeleteLinkResult> {
    const data = await this.request<{ ok: true; id: string; permanent: boolean }>(
      "DELETE",
      `/api/v1/links/${encodeURIComponent(id)}`,
      { query: options.permanent ? { permanent: "true" } : undefined },
    );
    return { id: data.id, permanent: data.permanent };
  }

  async restoreLink(id: string): Promise<Link> {
    const data = await this.request<{ link: Link }>(
      "POST",
      `/api/v1/links/${encodeURIComponent(id)}/restore`,
    );
    return data.link;
  }

  async listGroupLinks(
    id: string,
    query: { recursive?: boolean } & PageQuery = {},
  ): Promise<GroupLinksResult> {
    return this.request<GroupLinksResult>("GET", `/api/v1/groups/${encodeURIComponent(id)}/links`, {
      query,
    });
  }

  listGroups(query: PageQuery = {}): Promise<GroupList> {
    return this.request("GET", "/api/v1/groups", { query });
  }

  async createGroup(input: CreateGroupInput): Promise<Group> {
    const data = await this.request<{ group: Group }>("POST", "/api/v1/groups", { body: input });
    return data.group;
  }

  async getGroup(
    id: string,
  ): Promise<GroupTreeNode & { path: Array<{ id: string; name: string }> }> {
    const data = await this.request<{
      group: GroupTreeNode & { path: Array<{ id: string; name: string }> };
    }>("GET", `/api/v1/groups/${encodeURIComponent(id)}`);
    return data.group;
  }

  async updateGroup(id: string, patch: UpdateGroupInput): Promise<Group> {
    const data = await this.request<{ group: Group }>(
      "PATCH",
      `/api/v1/groups/${encodeURIComponent(id)}`,
      { body: patch },
    );
    return data.group;
  }

  async deleteGroup(
    id: string,
    options: { deleteLinks?: boolean } = {},
  ): Promise<DeleteGroupResult> {
    const data = await this.request<{
      ok: true;
      id: string;
      deletedGroups: number;
      movedLinks: number;
      deletedLinks: number;
    }>("DELETE", `/api/v1/groups/${encodeURIComponent(id)}`, {
      query: options.deleteLinks ? { deleteLinks: "true" } : undefined,
    });
    return {
      id: data.id,
      deletedGroups: data.deletedGroups,
      movedLinks: data.movedLinks,
      deletedLinks: data.deletedLinks,
    };
  }

  listTags(query: PageQuery = {}): Promise<TagList> {
    return this.request("GET", "/api/v1/tags", { query });
  }

  async createLinksBatch(items: CreateLinkInput[]): Promise<BatchResult> {
    return this.request<BatchResult>("POST", "/api/v1/links/batch", { body: { items } });
  }

  async updateLinksBatch(items: Array<UpdateLinkInput & { id: string }>): Promise<BatchResult> {
    return this.request<BatchResult>("PATCH", "/api/v1/links/batch", { body: { items } });
  }

  async deleteLinksBatch(items: Array<{ id: string }>): Promise<BatchResult> {
    return this.request<BatchResult>("DELETE", "/api/v1/links/batch", { body: { items } });
  }

  async exportData(
    options: { format?: "json" | "json.gz" } = {},
  ): Promise<ExportData | Uint8Array> {
    const format = options.format ?? "json";
    if (format === "json.gz") {
      return this.requestBinary("/api/v1/export", { query: { format } });
    }
    return this.request<ExportData>("GET", "/api/v1/export", {
      query: format === "json" ? { format } : undefined,
    });
  }

  syncStatus(): Promise<SyncStatus> {
    return this.request<SyncStatus>("GET", "/api/v1/sync/status");
  }

  getApiKeyState(): Promise<ApiKeyState> {
    return this.sessionRequest<ApiKeyState>("GET", "/api/me/api-keys");
  }

  createApiKey(input: {
    name: string;
    scopes?: ApiKeyScope[];
    expiresAt?: number | null;
  }): Promise<{ key: ApiKeyInfo & { secret: string } }> {
    return this.sessionRequest("POST", "/api/me/api-keys", { body: input });
  }

  updateApiKey(
    id: string,
    patch: {
      name?: string;
      expiresAt?: number | null;
      disabled?: boolean;
      scopes?: ApiKeyScope[];
    },
  ): Promise<{ key: ApiKeyInfo }> {
    return this.sessionRequest("PATCH", `/api/me/api-keys/${encodeURIComponent(id)}`, {
      body: patch,
    });
  }

  deleteApiKey(id: string): Promise<{ ok: true }> {
    return this.sessionRequest("DELETE", `/api/me/api-keys/${encodeURIComponent(id)}`);
  }

  rotateApiKey(id: string): Promise<{ key: ApiKeyInfo & { secret: string } }> {
    return this.sessionRequest("POST", `/api/me/api-keys/${encodeURIComponent(id)}/rotate`);
  }

  async listWebhooks(): Promise<Webhook[]> {
    const data = await this.request<{ webhooks: Webhook[] }>("GET", "/api/v1/webhooks");
    return data.webhooks;
  }

  async getWebhook(id: string): Promise<Webhook> {
    const data = await this.request<{ webhook: Webhook }>(
      "GET",
      `/api/v1/webhooks/${encodeURIComponent(id)}`,
    );
    return data.webhook;
  }

  async createWebhook(input: CreateWebhookInput): Promise<Webhook> {
    const data = await this.request<{ webhook: Webhook }>("POST", "/api/v1/webhooks", {
      body: input,
    });
    return data.webhook;
  }

  async updateWebhook(id: string, patch: UpdateWebhookInput): Promise<Webhook> {
    const data = await this.request<{ webhook: Webhook }>(
      "PATCH",
      `/api/v1/webhooks/${encodeURIComponent(id)}`,
      { body: patch },
    );
    return data.webhook;
  }

  async deleteWebhook(id: string): Promise<void> {
    await this.request<{ ok: true }>("DELETE", `/api/v1/webhooks/${encodeURIComponent(id)}`);
  }

  async rotateWebhookSecret(id: string): Promise<Webhook> {
    const data = await this.request<{ webhook: Webhook }>(
      "POST",
      `/api/v1/webhooks/${encodeURIComponent(id)}/rotate-secret`,
    );
    return data.webhook;
  }

  testWebhook(id: string): Promise<WebhookTestResult> {
    return this.request<WebhookTestResult>(
      "POST",
      `/api/v1/webhooks/${encodeURIComponent(id)}/test`,
    );
  }

  async listWebhookDeliveries(
    id: string,
    options: number | PageQuery = {},
  ): Promise<WebhookDelivery[]> {
    const query = typeof options === "number" ? { limit: options } : options;
    const data = await this.request<WebhookDeliveryList>(
      "GET",
      `/api/v1/webhooks/${encodeURIComponent(id)}/deliveries`,
      { query },
    );
    return data.deliveries;
  }

  listWebhookDeliveriesPage(id: string, query: PageQuery = {}): Promise<WebhookDeliveryList> {
    return this.request<WebhookDeliveryList>(
      "GET",
      `/api/v1/webhooks/${encodeURIComponent(id)}/deliveries`,
      { query },
    );
  }

  replayWebhookDelivery(id: string, deliveryId: string): Promise<WebhookTestResult> {
    return this.request<WebhookTestResult>(
      "POST",
      `/api/v1/webhooks/${encodeURIComponent(id)}/deliveries/${encodeURIComponent(deliveryId)}/replay`,
    );
  }
}

export function createNovdoraClient(options: NovdoraClientOptions): NovdoraClient {
  return new NovdoraClient(options);
}
