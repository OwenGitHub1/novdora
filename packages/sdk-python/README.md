# Novdora Python SDK

Zero-dependency Python client for the Novdora REST API (`v1`). It covers
links, groups, tags, search, batch writes, export, sync status, webhooks,
account/quota queries and scoped API key management using only the Python
standard library (`urllib`, `json`). Requires Python 3.9+.

## Install

```bash
pip install ./packages/sdk-python
# (from the repository; published package name: novdora)
```

## Quick start

```python
import os
from novdora import NovdoraClient, NovdoraApiError

client = NovdoraClient(api_key=os.environ["NOVDORA_API_KEY"])

# Account + search
print(client.get_me())
results = client.search_links(q="design", tags=["inspiration"], limit=10)

# Save, update and delete a link
created = client.create_link(
    "https://example.com/article?utm_source=newsletter",
    title="Example article",
    tags=["reading"],
)
client.update_link(created["link"]["id"], favorite=True)
client.delete_link(created["link"]["id"])

# Groups, tags and webhooks
client.create_group("Reading")
client.list_tags()
hook = client.create_webhook(
    "https://hooks.example.com/novdora",
    events=["link.created", "link.updated"],
)
print(hook["webhook"]["secret"])  # returned once

# Pagination, field projection, batch, export and sync status
client.list_links(limit=20, fields=["id", "title", "url"])
client.search_links(q="design", cursor="eyJvIjoyMH0")
client.batch_create_links([{"url": "https://example.com/a"}])
client.export_data(format="json.gz")  # returns bytes; "json" returns a dict
client.sync_status()

# Scoped key management (login session token, not API key)
manager = NovdoraClient(api_key=api_key, session_token="YOUR_SESSION_TOKEN")
keys = manager.get_api_keys()
created = manager.create_api_key("CI read", scopes=["read"])
manager.rotate_api_key(created["key"]["id"])
manager.delete_api_key(created["key"]["id"])
```

## Errors and retries

- Missing API keys raise `NovdoraConfigurationError`.
- Network failures raise `NovdoraNetworkError`.
- API failures raise `NovdoraApiError` with `status`, `code`, `message`,
  `details`, `request_id` and `retry_after` / `retry_after_seconds`.
- HTTP 429 rate limits are retried up to 3 attempts, honoring `Retry-After`
  (clamped to 0.2–5 seconds). `daily_quota_exceeded` and
  `monthly_quota_exceeded` are not retried.
- Free accounts can create read-only keys (3,000 calls/month trial); paid
  accounts get write scopes and 30,000/60,000 monthly quotas.

```python
try:
    client.get_link("missing")
except NovdoraApiError as error:
    if error.code == "rate_limited":
        time.sleep(error.retry_after or 1)
```

## Runnable example

```bash
NOVDORA_API_KEY=nvm_... python3 packages/sdk-python/examples/basic.py
```

## Run tests

```bash
python3 -m unittest discover -s packages/sdk-python/tests -v
```

## Links

- [API documentation](https://novdora.uk/api/)
- [Markdown API reference](https://novdora.uk/api/reference.md)
- [OpenAPI 3.1 specification](https://novdora.uk/api/openapi.json)
