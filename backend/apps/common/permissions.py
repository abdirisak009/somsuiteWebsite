from __future__ import annotations

from rest_framework.permissions import BasePermission


def is_admin_or_staff(user) -> bool:
    return bool(
        getattr(user, "role", None) in {"ADMIN", "STAFF"} or user.is_staff or user.is_superuser
    )


class IsAdminOrStaff(BasePermission):
    """Allow dashboard/CMS access to admins and staff only."""

    message = "You do not have permission to perform this action."

    def has_permission(self, request, view) -> bool:  # type: ignore[override]
        user = getattr(request, "user", None)
        if not user or not user.is_authenticated:
            return False
        return is_admin_or_staff(user)


class IsAdmin(BasePermission):
    message = "Administrator access is required."

    def has_permission(self, request, view) -> bool:  # type: ignore[override]
        user = getattr(request, "user", None)
        if not user or not user.is_authenticated:
            return False
        return bool(getattr(user, "role", None) == "ADMIN" or user.is_superuser)


class IsClient(BasePermission):
    message = "Client access is required."

    def has_permission(self, request, view) -> bool:  # type: ignore[override]
        user = getattr(request, "user", None)
        if not user or not user.is_authenticated:
            return False
        return bool(getattr(user, "role", None) == "CLIENT" and user.client_id)
