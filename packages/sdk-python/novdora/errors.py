"""Error types raised by the Novdora Python SDK."""

from __future__ import annotations

from typing import Any, Mapping, Optional


class NovdoraError(Exception):
    """Base class for every SDK error."""


class NovdoraConfigurationError(NovdoraError):
    """Raised when required client configuration (such as an API key) is missing."""


class NovdoraNetworkError(NovdoraError):
    """Raised when the HTTP request fails before receiving a response."""


class NovdoraApiError(NovdoraError):
    """Structured error returned by the Novdora REST API."""

    def __init__(
        self,
        status: int,
        code: str,
        message: str,
        details: Optional[Mapping[str, Any]] = None,
        retry_after: Optional[float] = None,
        request_id: Optional[str] = None,
    ) -> None:
        super().__init__(message or code or f"HTTP {status}")
        self.name = "NovdoraApiError"
        self.status = status
        self.code = code
        self.message = message or code or f"HTTP {status}"
        self.details = dict(details or {})
        self.retry_after = retry_after
        self.retry_after_seconds = retry_after
        self.request_id = request_id
