"""camelCase <-> snake_case helpers for the REST layer.

The frontend was written against a Go API that spoke camelCase, so we keep that
wire format while writing idiomatic snake_case Python internally.
"""

from __future__ import annotations

import re
from typing import Any

_UNDERSCORE_RE = re.compile(r"(.)([A-Z][a-z]+)")
_CAMEL_RE = re.compile(r"([a-z0-9])([A-Z])")


def to_camel(key: str) -> str:
    head, *tail = key.split("_")
    return head + "".join(part[:1].upper() + part[1:] for part in tail)


def to_snake(key: str) -> str:
    step_one = _UNDERSCORE_RE.sub(r"\1_\2", key)
    return _CAMEL_RE.sub(r"\1_\2", step_one).lower()


def camelize(value: Any) -> Any:
    if isinstance(value, dict):
        return {to_camel(str(k)): camelize(v) for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return [camelize(item) for item in value]
    return value


def snakeize(value: Any) -> Any:
    if isinstance(value, dict):
        return {to_snake(str(k)): snakeize(v) for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return [snakeize(item) for item in value]
    return value


class CamelCaseMixin:
    """Serialise to camelCase and accept camelCase input transparently."""

    def to_representation(self, instance: Any) -> Any:
        return camelize(super().to_representation(instance))

    def to_internal_value(self, data: Any) -> Any:
        if isinstance(data, dict):
            data = snakeize(data)
        return super().to_internal_value(data)
