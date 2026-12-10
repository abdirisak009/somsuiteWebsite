"""DRF exception handling that always returns ``{"error": "..."}``.

The frontend reads ``body.error`` for user-facing messages, so we normalise
DRF's nested validation payloads into a single readable string.
"""

from __future__ import annotations

from typing import Any

from rest_framework.views import exception_handler


def _flatten(data: Any) -> str:
    if isinstance(data, dict):
        if "error" in data and len(data) == 1:
            return str(data["error"])
        if set(data.keys()) == {"detail"}:
            return str(data["detail"])
        parts: list[str] = []
        for field, value in data.items():
            message = _flatten(value)
            if field in {"non_field_errors", "detail"} or field in {"error"}:
                parts.append(message)
            else:
                pretty_field = field.replace("_", " ")
                parts.append(f"{pretty_field}: {message}")
        return "; ".join(part for part in parts if part) or "Request failed"
    if isinstance(data, (list, tuple)):
        return "; ".join(_flatten(item) for item in data)
    return str(data)


def api_exception_handler(exc, context):  # type: ignore[override]
    response = exception_handler(exc, context)
    if response is None:
        return None
    response.data = {"error": _flatten(response.data)}
    return response
