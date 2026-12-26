import json
import os
import sys
import unittest
from urllib.parse import parse_qs, urlparse

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from novdora import (  # noqa: E402
    NovdoraApiError,
    NovdoraClient,
    NovdoraConfigurationError,
    NovdoraNetworkError,
)


class FakeTransport:
    def __init__(self, responses):
        self.responses = list(responses)
        self.calls = []

    def __call__(self, method, url, headers, body, timeout):
        self.calls.append(
            {
                "method": method,
                "url": url,
                "headers": dict(headers),
                "body": json.loads(body.decode("utf-8")) if body else None,
                "timeout": timeout,
            }
        )
        if not self.responses:
            return 200, {"content-type": "application/json"}, b"{}"
        item = self.responses.pop(0)
        if isinstance(item, Exception):
            raise item
        status, headers, payload = item
        raw = payload if isinstance(payload, bytes) else json.dumps(payload).encode("utf-8")
        return status, headers, raw


def ok(payload, headers=None):
    return 200, headers or {"content-type": "application/json"}, payload


class ClientTests(unittest.TestCase):
    def test_requires_api_key(self):
        with self.assertRaises(NovdoraConfigurationError):
            NovdoraClient(api_key="  ")

    def test_maps_search_query_headers_and_base_url(self):
        transport = FakeTransport([ok({"links": [], "meta": {"total": 0}})])
        client = NovdoraClient(
            "nvm_test",
            base_url="https://api.test/novdora/",
            opener=transport,
            timeout=12.5,
        )
        client.search_links(
            "design systems",
            tags=["ui", "reference"],
            favorite=True,
            limit=25,
            offset=50,
        )
        call = transport.calls[0]
        parsed = urlparse(call["url"])
        self.assertEqual(parsed.path, "/novdora/api/v1/search")
        self.assertEqual(call["method"], "GET")
        self.assertEqual(call["headers"]["X-API-Key"], "nvm_test")
        self.assertEqual(call["headers"]["Accept"], "application/json")
        self.assertEqual(call["timeout"], 12.5)
        self.assertIsNone(call["body"])
        query = parse_qs(parsed.query)
        self.assertEqual(query["q"], ["design systems"])
        self.assertEqual(query["tag"], ["ui", "reference"])
        self.assertEqual(query["favorite"], ["true"])
        self.assertEqual(query["limit"], ["25"])
        self.assertEqual(query["offset"], ["50"])

    def test_links_groups_tags_webhooks_and_account_methods(self):
        transport = FakeTransport(
            [
                ok({"plan": "monthly", "premium": True}),
                ok({"link": {"id": "l_1"}}),
                ok({"link": {"id": "l_1"}}),
                ok({"link": {"id": "l_1"}}),
                ok({"ok": True, "id": "l_1", "permanent": True}),
                ok({"link": {"id": "l_1"}}),
                ok({"groups": []}),
                ok({"group": {"id": "g_1"}}),
                ok({"group": {"id": "g_1"}}),
                ok({"ok": True, "id": "g_1"}),
                ok({"links": []}),
                ok({"tags": []}),
                ok({"webhooks": []}),
                ok({"webhook": {"id": "wh_1"}}),
                ok({"webhook": {"id": "wh_1"}}),
                ok({"webhook": {"id": "wh_1"}}),
                ok({"ok": True}),
                ok({"delivered": True}),
                ok({"deliveries": []}),
                ok({"webhook": {"id": "wh_1", "secret": "whsec_new"}}),
            ]
        )
        client = NovdoraClient("nvm_test", base_url="https://api.test", opener=transport)
        client.get_me()
        client.create_link(
            "https://example.com/a?utm_source=x",
            title="A",
            description="Desc",
            summary="Sum",
            tags=["one", "two"],
            group_id="g_1",
            favorite=True,
        )
        client.update_link("l_1", group_id=None, favorite=False)
        client.restore_link("l_1")
        client.delete_link("l_1", permanent=True)
        client.get_link("l/with space")
        client.list_groups()
        client.create_group("Reading", parent_id="g_1", order=2)
        client.update_group("g_1", name="Renamed", parent_id=None)
        client.delete_group("g_1", delete_links=True)
        client.list_group_links("g_1", recursive=True)
        client.list_tags()
        client.list_webhooks()
        client.get_webhook("wh_1")
        client.create_webhook(
            "https://hooks.example.com/a",
            description="Hook",
            events=["link.created", "link.updated"],
            enabled=False,
        )
        client.update_webhook("wh_1", enabled=True)
        client.delete_webhook("wh_1")
        client.test_webhook("wh_1")
        client.list_webhook_deliveries("wh_1", limit=10)
        client.rotate_webhook_secret("wh_1")

        def request_at(index):
            call = transport.calls[index]
            return call["method"], urlparse(call["url"]), call["body"]

        self.assertEqual(request_at(0)[0], "GET")
        self.assertEqual(request_at(0)[1].path, "/api/v1/me")
        method, url, body = request_at(1)
        self.assertEqual((method, url.path), ("POST", "/api/v1/links"))
        self.assertEqual(
            body,
            {
                "url": "https://example.com/a?utm_source=x",
                "title": "A",
                "description": "Desc",
                "summary": "Sum",
                "tags": ["one", "two"],
                "groupId": "g_1",
                "favorite": True,
            },
        )
        method, url, body = request_at(2)
        self.assertEqual((method, url.path), ("PATCH", "/api/v1/links/l_1"))
        self.assertEqual(body, {"groupId": None, "favorite": False})
        method, url, _ = request_at(4)
        self.assertEqual((method, url.path), ("DELETE", "/api/v1/links/l_1"))
        self.assertEqual(parse_qs(url.query)["permanent"], ["true"])
        self.assertEqual(urlparse(transport.calls[5]["url"]).path, "/api/v1/links/l%2Fwith%20space")
        method, url, body = request_at(7)
        self.assertEqual((method, url.path, body), ("POST", "/api/v1/groups", {"name": "Reading", "parentId": "g_1", "order": 2}))
        method, url, body = request_at(8)
        self.assertEqual((method, url.path, body), ("PATCH", "/api/v1/groups/g_1", {"name": "Renamed", "parentId": None}))
        method, url, _ = request_at(9)
        self.assertEqual(parse_qs(url.query)["deleteLinks"], ["true"])
        method, url, _ = request_at(10)
        self.assertEqual(parse_qs(url.query)["recursive"], ["true"])
        method, url, body = request_at(14)
        self.assertEqual((method, url.path), ("POST", "/api/v1/webhooks"))
        self.assertEqual(
            body,
            {
                "url": "https://hooks.example.com/a",
                "description": "Hook",
                "events": ["link.created", "link.updated"],
                "enabled": False,
            },
        )
        method, url, body = request_at(15)
        self.assertEqual((method, url.path, body), ("PATCH", "/api/v1/webhooks/wh_1", {"enabled": True}))
        method, url, body = request_at(19)
        self.assertEqual((method, url.path), ("POST", "/api/v1/webhooks/wh_1/rotate-secret"))

    def test_raises_structured_api_errors(self):
        transport = FakeTransport(
            [
                (
                    404,
                    {"content-type": "application/json"},
                    {"error": "link_not_found", "message": "Link not found."},
                )
            ]
        )
        client = NovdoraClient("nvm_test", base_url="https://api.test", opener=transport)
        with self.assertRaises(NovdoraApiError) as caught:
            client.get_link("missing")
        error = caught.exception
        self.assertEqual(error.status, 404)
        self.assertEqual(error.code, "link_not_found")
        self.assertEqual(error.message, "Link not found.")
        self.assertEqual(error.details["error"], "link_not_found")
        self.assertIsNone(error.retry_after)

    def test_retries_rate_limit_using_retry_after_header(self):
        transport = FakeTransport(
            [
                (
                    429,
                    {"content-type": "application/json", "Retry-After": "2.5"},
                    {"error": "rate_limited", "message": "Slow down."},
                ),
                ok({"plan": "monthly"}),
            ]
        )
        sleeps = []
        client = NovdoraClient(
            "nvm_test",
            base_url="https://api.test",
            opener=transport,
            sleep=sleeps.append,
        )
        self.assertEqual(client.get_me()["plan"], "monthly")
        self.assertEqual(len(transport.calls), 2)
        self.assertEqual(sleeps, [2.5])

    def test_does_not_retry_daily_quota_or_after_max_attempts(self):
        quota_transport = FakeTransport(
            [
                (
                    429,
                    {"content-type": "application/json", "Retry-After": "3600"},
                    {"error": "daily_quota_exceeded", "message": "Exhausted."},
                )
            ]
        )
        sleeps = []
        client = NovdoraClient(
            "nvm_test",
            base_url="https://api.test",
            opener=quota_transport,
            sleep=sleeps.append,
        )
        with self.assertRaises(NovdoraApiError) as caught:
            client.get_me()
        self.assertEqual(caught.exception.code, "daily_quota_exceeded")
        self.assertEqual(caught.exception.retry_after, 3600.0)
        self.assertEqual(sleeps, [])
        self.assertEqual(len(quota_transport.calls), 1)

        rate_transport = FakeTransport(
            [
                (429, {"Retry-After": "0.2"}, {"error": "rate_limited", "message": "busy"}),
                (429, {"Retry-After": "0.2"}, {"error": "rate_limited", "message": "busy"}),
                (429, {"Retry-After": "0.2"}, {"error": "rate_limited", "message": "busy"}),
            ]
        )
        sleeps = []
        client = NovdoraClient(
            "nvm_test",
            base_url="https://api.test",
            opener=rate_transport,
            sleep=sleeps.append,
            max_retries=3,
        )
        with self.assertRaises(NovdoraApiError) as rate_error:
            client.get_me()
        self.assertEqual(rate_error.exception.code, "rate_limited")
        self.assertEqual(sleeps, [0.2, 0.2])
        self.assertEqual(len(rate_transport.calls), 3)

    def test_wraps_network_failures(self):
        transport = FakeTransport([TimeoutError("timed out")])
        client = NovdoraClient("nvm_test", base_url="https://api.test", opener=transport)
        with self.assertRaises(NovdoraNetworkError):
            client.get_me()

    def test_extended_contract_pagination_batch_export_sync_webhooks_and_keys(self):
        transport = FakeTransport(
            [
                ok({}),
                ok({}),
                ok({}),
                ok({}),
                ok({}),
                ok({"total": 1, "succeeded": 1, "failed": 0, "results": []}),
                ok({"total": 1, "succeeded": 1, "failed": 0, "results": []}),
                ok({"total": 1, "succeeded": 1, "failed": 0, "results": []}),
                ok({"exportedAt": "now", "formatVersion": 1}),
                (200, {"content-type": "application/gzip"}, b"\x1f\x8b\x08\x00"),
                ok({"revision": 2}),
                ok({"deliveries": [], "items": [], "nextCursor": None, "meta": {}}),
                ok({"delivered": True, "delivery": {"id": "whd_2"}}),
                ok({"keys": []}),
                ok({"key": {"id": "key_1", "secret": "nvm_new"}}),
                ok({"key": {"id": "key_1"}}),
                ok({"key": {"id": "key_1", "secret": "nvm_rot"}}),
                ok({"ok": True}),
            ]
        )
        client = NovdoraClient(
            "nvm_test",
            session_token="session_test",
            base_url="https://api.test",
            opener=transport,
        )
        client.list_links(limit=10, cursor="cur", fields=["id", "title"])
        client.search_links("design", cursor="c", fields="id,title")
        client.list_groups(limit=5, offset=2)
        client.list_group_links("g_1", recursive=True, limit=3)
        client.list_tags(limit=4)
        client.batch_create_links([{"url": "https://example.com/a"}])
        client.batch_update_links([{"id": "l_1", "title": "New"}])
        client.batch_delete_links([{"id": "l_1"}])
        json_export = client.export_data()
        gzip_export = client.export_data(format="json.gz")
        client.sync_status()
        client.list_webhook_deliveries("wh_1", limit=5, cursor="c")
        client.replay_webhook_delivery("wh_1", "whd_1")
        client.get_api_keys()
        client.create_api_key("CI", scopes=["read"], expires_at=1234)
        client.update_api_key("key_1", disabled=True)
        client.rotate_api_key("key_1")
        client.delete_api_key("key_1")

        self.assertEqual(json_export["formatVersion"], 1)
        self.assertEqual(gzip_export, b"\x1f\x8b\x08\x00")

        def parsed(index):
            call = transport.calls[index]
            return call["method"], urlparse(call["url"]), call["body"], call["headers"]

        method, url, body, headers = parsed(0)
        query = parse_qs(url.query)
        self.assertEqual((method, url.path), ("GET", "/api/v1/links"))
        self.assertEqual(query["limit"], ["10"])
        self.assertEqual(query["cursor"], ["cur"])
        self.assertEqual(query["fields"], ["id", "title"])
        self.assertEqual(headers["X-API-Key"], "nvm_test")

        method, url, body, _ = parsed(1)
        query = parse_qs(url.query)
        self.assertEqual(query["cursor"], ["c"])
        self.assertEqual(query["fields"], ["id,title"])

        self.assertEqual(parsed(2)[0], "GET")
        self.assertEqual(parse_qs(parsed(2)[1].query)["limit"], ["5"])
        self.assertEqual(parse_qs(parsed(3)[1].query)["recursive"], ["true"])
        self.assertEqual(parse_qs(parsed(4)[1].query)["limit"], ["4"])

        method, url, body, _ = parsed(5)
        self.assertEqual((method, url.path, body), ("POST", "/api/v1/links/batch", {"items": [{"url": "https://example.com/a"}]}))
        method, url, body, _ = parsed(6)
        self.assertEqual((method, url.path, body), ("PATCH", "/api/v1/links/batch", {"items": [{"id": "l_1", "title": "New"}]}))
        method, url, body, _ = parsed(7)
        self.assertEqual((method, url.path, body), ("DELETE", "/api/v1/links/batch", {"items": [{"id": "l_1"}]}))

        self.assertEqual(parsed(8)[1].path, "/api/v1/export")
        self.assertEqual(parse_qs(parsed(9)[1].query)["format"], ["json.gz"])
        self.assertEqual(parsed(10)[1].path, "/api/v1/sync/status")
        deliveries = parsed(11)
        self.assertEqual(deliveries[1].path, "/api/v1/webhooks/wh_1/deliveries")
        self.assertEqual(parse_qs(deliveries[1].query)["cursor"], ["c"])
        replay = parsed(12)
        self.assertEqual(
            (replay[0], replay[1].path),
            ("POST", "/api/v1/webhooks/wh_1/deliveries/whd_1/replay"),
        )

        method, url, body, headers = parsed(13)
        self.assertEqual(url.path, "/api/me/api-keys")
        self.assertEqual(headers["Authorization"], "Bearer session_test")
        self.assertNotIn("X-API-Key", headers)
        method, url, body, headers = parsed(14)
        self.assertEqual((method, body), ("POST", {"name": "CI", "scopes": ["read"], "expiresAt": 1234}))
        method, url, body, _ = parsed(15)
        self.assertEqual((method, url.path, body), ("PATCH", "/api/me/api-keys/key_1", {"disabled": True}))
        self.assertEqual(parsed(16)[1].path, "/api/me/api-keys/key_1/rotate")
        self.assertEqual(parsed(17)[0], "DELETE")

    def test_monthly_quota_is_not_retried_and_request_id_is_exposed(self):
        transport = FakeTransport(
            [
                (
                    429,
                    {"content-type": "application/json", "Retry-After": "3600"},
                    {
                        "error": "monthly_quota_exceeded",
                        "message": "Exhausted.",
                        "requestId": "req_monthly_1",
                    },
                ),
                ok({"plan": "free"}),
            ]
        )
        sleeps = []
        client = NovdoraClient(
            "nvm_test",
            base_url="https://api.test",
            opener=transport,
            sleep=sleeps.append,
        )
        with self.assertRaises(NovdoraApiError) as caught:
            client.get_me()
        self.assertEqual(caught.exception.code, "monthly_quota_exceeded")
        self.assertEqual(caught.exception.retry_after, 3600.0)
        self.assertEqual(caught.exception.request_id, "req_monthly_1")
        self.assertEqual(sleeps, [])
        self.assertEqual(len(transport.calls), 1)


if __name__ == "__main__":
    unittest.main()
