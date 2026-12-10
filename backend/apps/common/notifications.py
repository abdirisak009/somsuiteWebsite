"""Best-effort transactional email helpers.

Notifications must never break an API request, so every send is wrapped and
failures are logged instead of raised.
"""

from __future__ import annotations

import logging

from django.conf import settings
from django.core.mail import send_mail

logger = logging.getLogger(__name__)


def notify_new_request(obj) -> None:
    recipient = getattr(settings, "NOTIFY_EMAIL", "")
    if not recipient:
        return

    subject = f"New website enquiry: {obj.service} — {obj.name}"
    lines = [
        "A new enquiry was submitted on the website.",
        "",
        f"Name: {obj.name}",
        f"Service: {obj.service}",
        f"Email: {obj.email or '—'}",
        f"Phone: {obj.phone or '—'}",
        f"Company: {obj.company or '—'}",
        f"Project: {obj.project.name if obj.project_id else '—'}",
        "",
        "Description:",
        obj.description or "—",
    ]
    try:
        send_mail(
            subject=subject,
            message="\n".join(lines),
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[recipient],
            fail_silently=True,
        )
    except Exception:  # pragma: no cover - defensive
        logger.exception("Failed to send enquiry notification email")
