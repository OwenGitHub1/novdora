"""Zero-dependency client for the Novdora REST API v1."""

from __future__ import annotations

import json
import time
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import dataclass
from typing import Any, Callable, Dict, Iterable, List, Mapping, Optional, Tuple, Union

from .errors import (
    NovdoraApiError,
    NovdoraConfigurationError,
    NovdoraNetworkError,
)

DEFAULT_BASE_URL = "https://auth.owenonline.uk/novdora-api"

_UNSET: Any = object()

Opener = Callable[[str, str, Mapping[str, str], Optional[bytes], float], Tuple[int, Mapping[str, str], bytes]]


@dataclass(frozen=True)
class HttpResponse:
    status: int
    headers: Mapping[str, str]
    body: bytes


def _lower_headers(headers: Mapping[str, str]) -> Dict[str, str]:
    return {str(key).lower(): str(value) for key, value in headers.items()}


def _default_opener(
    method: str,
    url: str,
    headers: Mapping[str, str],
    body: Optional[bytes],
    timeout: float,
) -> Tuple[int, Mapping[str, str], bytes]:
    request = urllib.request.Request(url, data=body, headers=dict(headers), method=method)
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            return response.status, dict(response.headers.items()), response.read()
    except urllib.error.HTTPError as error:
        raw = error.read() if hasattr(error, "read") else b""
        return error.code, dict(error.headers.items()) if error.headers else {}, raw
    except (urllib.error.URLError, TimeoutError, OSError) as error:
        reason = getattr(error, "reason", error)
        raise NovdoraNetworkError(f"Novdora API network error: {reason}") from error


def _query_value(value: Any) -> Any:
    if isinstance(value, bool):
        return "true" if value else "false"
    return value


def _append_query(params: List[Tuple[str, str]], query: Optional[Mapping[str, Any]]) -> None:
    if not query:
        return
    for key, raw in query.items():
        if raw is None or raw == "":
            continue
        param = "tag" if key == "tags" else key
        values: Iterable[Any] = raw if isinstance(raw, (list, tuple)) else [raw]
        for value in values:
            if value is None or value == "":
                continue
            params.append((param, str(_query_value(value))))


class NovdoraClient:
    """Synchronous Novdora API client using only the Python standard library.

    Args:
        api_key: API key created in Novdora Settings -> API management.
        session_token: Optional login session token for multi-key management methods.
        base_url: REST API base URL; defaults to the hosted Novdora endpoint.
        timeout: Per-request timeout in seconds.
        max_retries: Maximum attempts for HTTP 429 rate limits (default 3).
        opener: Optional transport override for tests or custom HTTP stacks.
        sleep: Optional sleep function used between 429 retries.
    """

    def __init__(
        self,
        api_key: Optional[str] = None,
        *,
        session_token: Optional[str] = None,
        base_url: str = DEFAULT_BASE_URL,
        timeout: float = 30.0,
        max_retries: int = 3,
        opener: Optional[Opener] = None,
        sleep: Callable[[float], None] = time.sleep,
    ) -> None:
        if not isinstance(api_key, str) or not api_key.strip():
            raise NovdoraConfigurationError(
                "NovdoraClient requires an API key (set NOVDORA_API_KEY or pass api_key=...)."
            )
        self.api_key = api_key.strip()
        self.session_token = (
            session_token.strip()
            if isinstance(session_token, str) and session_token.strip()
            else None
        )
        self.base_url = str(base_url or DEFAULT_BASE_URL).rstrip("/")
        self.timeout = timeout
        self.max_retries = max(1, int(max_retries))
        self._opener = opener or _default_opener
        self._sleep = sleep

    # ------------------------------------------------------------------ HTTP
    def _request(
        self,
        method: str,
        path: str,
        *,
        query: Optional[Mapping[str, Any]] = None,
        body: Optional[Mapping[str, Any]] = None,
        session: bool = False,
    ) -> Dict[str, Any]:
        params: List[Tuple[str, str]] = []
        _append_query(params, query)
        url = f"{self.base_url}{path}"
        if params:
            url += "?" + urllib.parse.urlencode(params)
        headers: Dict[str, str] = {"Accept": "application/json"}
        if session:
            if not self.session_token:
                raise NovdoraConfigurationError(
                    "API key management requires a login session token (session_token=...)."
                )
            headers["Authorization"] = f"Bearer {self.session_token}"
        else:
            headers["X-API-Key"] = self.api_key
        payload: Optional[bytes] = None
        if body is not None:
            headers["Content-Type"] = "application/json"
            payload = json.dumps(body, separators=(",", ":")).encode("utf-8")

        attempt = 0
        while True:
            attempt += 1
            try:
                status, raw_headers, raw_body = self._opener(
                    method, url, headers, payload, self.timeout
                )
            except NovdoraNetworkError:
                raise
            except Exception as error:  # noqa: BLE001 - transport errors are normalized
                raise NovdoraNetworkError(f"Novdora API network error: {error}") from error
            headers_lower = _lower_headers(raw_headers or {})
            text = raw_body.decode("utf-8", errors="replace") if raw_body else ""
            parsed: Dict[str, Any] = {}
            if text:
                try:
                    candidate = json.loads(text)
                    if isinstance(candidate, dict):
                        parsed = candidate
                except ValueError:
                    parsed = {}
            if status < 200 or status >= 300:
                code = str(parsed.get("error") or f"http_{status}")
                message = str(parsed.get("message") or code or f"HTTP {status}")
                retry_after = self._retry_after(headers_lower, parsed)
                if (
                    status == 429
                    and code not in ("daily_quota_exceeded", "monthly_quota_exceeded")
                    and attempt < self.max_retries
                ):
                    self._sleep(self._retry_delay(retry_after))
                    continue
                raise NovdoraApiError(
                    status,
                    code,
                    message,
                    details=parsed,
                    retry_after=retry_after,
                    request_id=parsed.get("requestId"),
                )
            return parsed

    def _session_request(
        self,
        method: str,
        path: str,
        *,
        query: Optional[Mapping[str, Any]] = None,
        body: Optional[Mapping[str, Any]] = None,
    ) -> Dict[str, Any]:
        return self._request(method, path, query=query, body=body, session=True)

    def _request_bytes(
        self,
        method: str,
        path: str,
        *,
        query: Optional[Mapping[str, Any]] = None,
    ) -> bytes:
        params: List[Tuple[str, str]] = []
        _append_query(params, query)
        url = f"{self.base_url}{path}"
        if params:
            url += "?" + urllib.parse.urlencode(params)
        headers = {"Accept": "*/*", "X-API-Key": self.api_key}
        try:
            status, _, raw_body = self._opener(method, url, headers, None, self.timeout)
        except NovdoraNetworkError:
            raise
        except Exception as error:  # noqa: BLE001
            raise NovdoraNetworkError(f"Novdora API network error: {error}") from error
        if status < 200 or status >= 300:
            parsed: Dict[str, Any] = {}
            try:
                candidate = json.loads(raw_body.decode("utf-8", errors="replace"))
                if isinstance(candidate, dict):
                    parsed = candidate
            except ValueError:
                parsed = {}
            code = str(parsed.get("error") or f"http_{status}")
            raise NovdoraApiError(
                status,
                code,
                str(parsed.get("message") or code),
                details=parsed,
                request_id=parsed.get("requestId"),
            )
        return raw_body

    @staticmethod
    def _retry_after(headers: Mapping[str, str], payload: Mapping[str, Any]) -> Optional[float]:
        raw = headers.get("retry-after", payload.get("retryAfter"))
        if raw is None or raw == "":
            return None
        try:
            value = float(raw)
        except (TypeError, ValueError):
            return None
        return value if value > 0 else None

    @staticmethod
    def _retry_delay(retry_after: Optional[float]) -> float:
        value = retry_after if retry_after is not None else 1.0
        return min(5.0, max(0.2, float(value)))

    # --------------------------------------------------------------- account
    def get_me(self) -> Dict[str, Any]:
        """Return the API account plan, scopes, monthly quota and usage."""
        return self._request("GET", "/api/v1/me")

    # ------------------------------------------------------------- api keys
    def get_api_keys(self) -> Dict[str, Any]:
        """List API keys, plan, monthly quota and rate limit (session token)."""
        return self._session_request("GET", "/api/me/api-keys")

    def create_api_key(
        self,
        name: str,
        *,
        scopes: Optional[Iterable[str]] = None,
        expires_at: Optional[int] = None,
    ) -> Dict[str, Any]:
        body: Dict[str, Any] = {"name": name}
        if scopes is not None:
            body["scopes"] = list(scopes)
        if expires_at is not None:
            body["expiresAt"] = expires_at
        return self._session_request("POST", "/api/me/api-keys", body=body)

    def update_api_key(
        self,
        key_id: str,
        *,
        name: Any = _UNSET,
        scopes: Any = _UNSET,
        expires_at: Any = _UNSET,
        disabled: Any = _UNSET,
    ) -> Dict[str, Any]:
        body: Dict[str, Any] = {}
        if name is not _UNSET:
            body["name"] = name
        if scopes is not _UNSET:
            body["scopes"] = list(scopes)
        if expires_at is not _UNSET:
            body["expiresAt"] = expires_at
        if disabled is not _UNSET:
            body["disabled"] = disabled
        if not body:
            raise ValueError("update_api_key requires at least one field.")
        return self._session_request(
            "PATCH", f"/api/me/api-keys/{urllib.parse.quote(key_id, safe='')}", body=body
        )

    def delete_api_key(self, key_id: str) -> Dict[str, Any]:
        return self._session_request(
            "DELETE", f"/api/me/api-keys/{urllib.parse.quote(key_id, safe='')}"
        )

    def rotate_api_key(self, key_id: str) -> Dict[str, Any]:
        return self._session_request(
            "POST",
            f"/api/me/api-keys/{urllib.parse.quote(key_id, safe='')}/rotate",
        )

    # ----------------------------------------------------------------- links
    def list_links(
        self,
        *,
        query: Optional[str] = None,
        tags: Optional[Union[str, Iterable[str]]] = None,
        favorite: Optional[bool] = None,
        limit: Optional[int] = None,
        cursor: Optional[str] = None,
        offset: Optional[int] = None,
        fields: Optional[Union[str, Iterable[str]]] = None,
    ) -> Dict[str, Any]:
        tag_value = list(tags) if isinstance(tags, (list, tuple, set)) else tags
        field_value = list(fields) if isinstance(fields, (list, tuple, set)) else fields
        return self._request(
            "GET",
            "/api/v1/links",
            query={
                "q": query,
                "tags": tag_value,
                "favorite": favorite,
                "limit": limit,
                "cursor": cursor,
                "offset": offset,
                "fields": field_value,
            },
        )

    def search_links(
        self,
        query: Optional[str] = None,
        *,
        q: Optional[str] = None,
        tags: Optional[Union[str, Iterable[str]]] = None,
        favorite: Optional[bool] = None,
        limit: Optional[int] = None,
        offset: Optional[int] = None,
        cursor: Optional[str] = None,
        fields: Optional[Union[str, Iterable[str]]] = None,
    ) -> Dict[str, Any]:
        tag_value = list(tags) if isinstance(tags, (list, tuple, set)) else tags
        field_value = list(fields) if isinstance(fields, (list, tuple, set)) else fields
        return self._request(
            "GET",
            "/api/v1/search",
            query={
                "q": query if query is not None else q,
                "tags": tag_value,
                "favorite": favorite,
                "limit": limit,
                "offset": offset,
                "cursor": cursor,
                "fields": field_value,
            },
        )

    def get_link(self, link_id: str) -> Dict[str, Any]:
        return self._request("GET", f"/api/v1/links/{urllib.parse.quote(link_id, safe='')}")

    def create_link(
        self,
        url: str,
        *,
        title: Optional[str] = None,
        description: Optional[str] = None,
        summary: Optional[str] = None,
        tags: Optional[Union[str, Iterable[str]]] = None,
        group_id: Optional[str] = None,
        favorite: Optional[bool] = None,
    ) -> Dict[str, Any]:
        body: Dict[str, Any] = {"url": url}
        if title is not None:
            body["title"] = title
        if description is not None:
            body["description"] = description
        if summary is not None:
            body["summary"] = summary
        if tags is not None:
            body["tags"] = list(tags) if not isinstance(tags, str) and isinstance(tags, Iterable) else tags
        if group_id is not None:
            body["groupId"] = group_id
        if favorite is not None:
            body["favorite"] = favorite
        return self._request("POST", "/api/v1/links", body=body)

    def update_link(self, link_id: str, **fields: Any) -> Dict[str, Any]:
        allowed = {"url", "title", "description", "summary", "tags", "groupId", "group_id", "favorite"}
        unknown = set(fields) - allowed
        if unknown:
            raise ValueError(f"Unsupported link field(s): {', '.join(sorted(unknown))}")
        body: Dict[str, Any] = {}
        for key, value in fields.items():
            mapped = "groupId" if key == "group_id" else key
            body[mapped] = value
        if not body:
            raise ValueError("update_link requires at least one field.")
        return self._request(
            "PATCH", f"/api/v1/links/{urllib.parse.quote(link_id, safe='')}", body=body
        )

    def delete_link(self, link_id: str, *, permanent: bool = False) -> Dict[str, Any]:
        return self._request(
            "DELETE",
            f"/api/v1/links/{urllib.parse.quote(link_id, safe='')}",
            query={"permanent": "true"} if permanent else None,
        )

    def restore_link(self, link_id: str) -> Dict[str, Any]:
        return self._request(
            "POST", f"/api/v1/links/{urllib.parse.quote(link_id, safe='')}/restore"
        )

    def batch_create_links(self, items: Iterable[Mapping[str, Any]]) -> Dict[str, Any]:
        return self._request("POST", "/api/v1/links/batch", body={"items": list(items)})

    def batch_update_links(self, items: Iterable[Mapping[str, Any]]) -> Dict[str, Any]:
        return self._request("PATCH", "/api/v1/links/batch", body={"items": list(items)})

    def batch_delete_links(self, items: Iterable[Mapping[str, Any]]) -> Dict[str, Any]:
        return self._request("DELETE", "/api/v1/links/batch", body={"items": list(items)})

    def export_data(self, *, format: str = "json") -> Union[Dict[str, Any], bytes]:
        if format not in ("json", "json.gz"):
            raise ValueError("export_data format must be 'json' or 'json.gz'.")
        if format == "json.gz":
            return self._request_bytes("GET", "/api/v1/export", query={"format": "json.gz"})
        return self._request("GET", "/api/v1/export", query={"format": "json"})

    def sync_status(self) -> Dict[str, Any]:
        return self._request("GET", "/api/v1/sync/status")

    # ---------------------------------------------------------------- groups
    def list_groups(
        self,
        *,
        limit: Optional[int] = None,
        cursor: Optional[str] = None,
        offset: Optional[int] = None,
        fields: Optional[Union[str, Iterable[str]]] = None,
    ) -> Dict[str, Any]:
        field_value = list(fields) if isinstance(fields, (list, tuple, set)) else fields
        return self._request(
            "GET",
            "/api/v1/groups",
            query={"limit": limit, "cursor": cursor, "offset": offset, "fields": field_value},
        )

    def get_group(self, group_id: str) -> Dict[str, Any]:
        return self._request("GET", f"/api/v1/groups/{urllib.parse.quote(group_id, safe='')}")

    def create_group(
        self,
        name: str,
        *,
        parent_id: Optional[str] = None,
        order: Optional[float] = None,
    ) -> Dict[str, Any]:
        body: Dict[str, Any] = {"name": name}
        if parent_id is not None:
            body["parentId"] = parent_id
        if order is not None:
            body["order"] = order
        return self._request("POST", "/api/v1/groups", body=body)

    def update_group(
        self,
        group_id: str,
        *,
        name: Any = _UNSET,
        parent_id: Any = _UNSET,
        order: Any = _UNSET,
    ) -> Dict[str, Any]:
        body: Dict[str, Any] = {}
        if name is not _UNSET:
            body["name"] = name
        if parent_id is not _UNSET:
            body["parentId"] = parent_id
        if order is not _UNSET:
            body["order"] = order
        if not body:
            raise ValueError("update_group requires at least one field.")
        return self._request(
            "PATCH", f"/api/v1/groups/{urllib.parse.quote(group_id, safe='')}", body=body
        )

    def delete_group(self, group_id: str, *, delete_links: bool = False) -> Dict[str, Any]:
        return self._request(
            "DELETE",
            f"/api/v1/groups/{urllib.parse.quote(group_id, safe='')}",
            query={"deleteLinks": "true"} if delete_links else None,
        )

    def list_group_links(
        self,
        group_id: str,
        *,
        recursive: bool = False,
        limit: Optional[int] = None,
        cursor: Optional[str] = None,
        offset: Optional[int] = None,
        fields: Optional[Union[str, Iterable[str]]] = None,
    ) -> Dict[str, Any]:
        field_value = list(fields) if isinstance(fields, (list, tuple, set)) else fields
        return self._request(
            "GET",
            f"/api/v1/groups/{urllib.parse.quote(group_id, safe='')}/links",
            query={
                "recursive": "true" if recursive else None,
                "limit": limit,
                "cursor": cursor,
                "offset": offset,
                "fields": field_value,
            },
        )

    # ------------------------------------------------------------------ tags
    def list_tags(
        self,
        *,
        limit: Optional[int] = None,
        cursor: Optional[str] = None,
        offset: Optional[int] = None,
        fields: Optional[Union[str, Iterable[str]]] = None,
    ) -> Dict[str, Any]:
        field_value = list(fields) if isinstance(fields, (list, tuple, set)) else fields
        return self._request(
            "GET",
            "/api/v1/tags",
            query={"limit": limit, "cursor": cursor, "offset": offset, "fields": field_value},
        )

    # -------------------------------------------------------------- webhooks
    def list_webhooks(self) -> Dict[str, Any]:
        return self._request("GET", "/api/v1/webhooks")

    def get_webhook(self, webhook_id: str) -> Dict[str, Any]:
        return self._request(
            "GET", f"/api/v1/webhooks/{urllib.parse.quote(webhook_id, safe='')}"
        )

    def create_webhook(
        self,
        url: str,
        *,
        description: Optional[str] = None,
        events: Optional[Iterable[str]] = None,
        enabled: Optional[bool] = None,
    ) -> Dict[str, Any]:
        body: Dict[str, Any] = {"url": url}
        if description is not None:
            body["description"] = description
        if events is not None:
            body["events"] = list(events)
        if enabled is not None:
            body["enabled"] = enabled
        return self._request("POST", "/api/v1/webhooks", body=body)

    def update_webhook(
        self,
        webhook_id: str,
        *,
        url: Any = _UNSET,
        description: Any = _UNSET,
        events: Any = _UNSET,
        enabled: Any = _UNSET,
    ) -> Dict[str, Any]:
        body: Dict[str, Any] = {}
        if url is not _UNSET:
            body["url"] = url
        if description is not _UNSET:
            body["description"] = description
        if events is not _UNSET:
            body["events"] = list(events)
        if enabled is not _UNSET:
            body["enabled"] = enabled
        if not body:
            raise ValueError("update_webhook requires at least one field.")
        return self._request(
            "PATCH", f"/api/v1/webhooks/{urllib.parse.quote(webhook_id, safe='')}", body=body
        )

    def delete_webhook(self, webhook_id: str) -> Dict[str, Any]:
        return self._request(
            "DELETE", f"/api/v1/webhooks/{urllib.parse.quote(webhook_id, safe='')}"
        )

    def test_webhook(self, webhook_id: str) -> Dict[str, Any]:
        return self._request(
            "POST", f"/api/v1/webhooks/{urllib.parse.quote(webhook_id, safe='')}/test"
        )

    def list_webhook_deliveries(
        self,
        webhook_id: str,
        *,
        limit: Optional[int] = None,
        cursor: Optional[str] = None,
        offset: Optional[int] = None,
    ) -> Dict[str, Any]:
        return self._request(
            "GET",
            f"/api/v1/webhooks/{urllib.parse.quote(webhook_id, safe='')}/deliveries",
            query={"limit": limit, "cursor": cursor, "offset": offset},
        )

    def replay_webhook_delivery(self, webhook_id: str, delivery_id: str) -> Dict[str, Any]:
        return self._request(
            "POST",
            (
                f"/api/v1/webhooks/{urllib.parse.quote(webhook_id, safe='')}"
                f"/deliveries/{urllib.parse.quote(delivery_id, safe='')}/replay"
            ),
        )

    def rotate_webhook_secret(self, webhook_id: str) -> Dict[str, Any]:
        return self._request(
            "POST",
            f"/api/v1/webhooks/{urllib.parse.quote(webhook_id, safe='')}/rotate-secret",
        )
