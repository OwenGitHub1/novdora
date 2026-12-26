"""Runnable Novdora Python SDK example.

Usage:
    NOVDORA_API_KEY=nvm_... python3 packages/sdk-python/examples/basic.py
Optional:
    NOVDORA_API_URL=https://auth.owenonline.uk/novdora-api
"""

import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from novdora import NovdoraApiError, NovdoraClient  # noqa: E402


def main() -> int:
    api_key = os.environ.get("NOVDORA_API_KEY")
    if not api_key:
        print("Set NOVDORA_API_KEY first (Novdora Settings -> API management).", file=sys.stderr)
        return 2
    client = NovdoraClient(
        api_key=api_key,
        base_url=os.environ.get("NOVDORA_API_URL", "https://auth.owenonline.uk/novdora-api"),
    )
    try:
        account = client.get_me()
        print(
            f"Plan: {account.get('plan')} "
            f"({account.get('usedThisMonth', account.get('usedToday'))}/"
            f"{account.get('monthlyLimit', account.get('dailyLimit'))} this month)"
        )
        tags = client.list_tags()
        print("Tags:", ", ".join(item["tag"] for item in tags.get("tags", [])[:10]) or "(none)")
        results = client.search_links(q="docs", limit=5)
        for link in results.get("links", []):
            print(f"- {link['title']} — {link['url']}")
        created = client.create_link(
            "https://example.com/novdora-python-demo?utm_source=sdk",
            title="Novdora Python SDK demo",
            tags=["sdk", "python"],
        )
        link_id = created["link"]["id"]
        print("Created link:", link_id)
        deleted = client.delete_link(link_id, permanent=True)
        print("Deleted permanently:", deleted.get("permanent"))
        return 0
    except NovdoraApiError as error:
        print(f"API error {error.status} [{error.code}]: {error.message}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
