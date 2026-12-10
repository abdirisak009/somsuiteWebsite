from __future__ import annotations

from django.conf import settings
from django.core.management.base import BaseCommand

from apps.accounts.models import User


class Command(BaseCommand):
    help = "Create the initial CMS administrator from CMS_BOOTSTRAP_* env vars (idempotent)."

    def add_arguments(self, parser):
        parser.add_argument("--email", default=None)
        parser.add_argument("--password", default=None)
        parser.add_argument("--name", default=None)

    def handle(self, *args, **options):
        import os

        email = (options["email"] or os.getenv("CMS_BOOTSTRAP_EMAIL") or "admin@somsuite.local").lower()
        password = options["password"] or os.getenv("CMS_BOOTSTRAP_PASSWORD") or "Admin@12345"
        name = options["name"] or os.getenv("CMS_BOOTSTRAP_NAME") or "Somsuite Admin"

        user, created = User.objects.get_or_create(
            email=email,
            defaults={"name": name, "role": "ADMIN", "is_staff": True, "is_superuser": True},
        )
        if created:
            user.set_password(password)
            user.save(update_fields=["password"])
            self.stdout.write(self.style.SUCCESS(f"Created CMS administrator {email}"))
        else:
            changed = False
            if not user.is_staff:
                user.is_staff = True
                changed = True
            if not user.is_superuser:
                user.is_superuser = True
                changed = True
            if user.role != "ADMIN":
                user.role = "ADMIN"
                changed = True
            if changed:
                user.save(update_fields=["is_staff", "is_superuser", "role"])
            self.stdout.write(f"CMS administrator {email} already exists")

        if settings.DEBUG:
            self.stdout.write(f"  email: {email}")
            if created:
                self.stdout.write(f"  password: {password}")
