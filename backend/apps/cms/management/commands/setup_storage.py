from __future__ import annotations

from pathlib import Path

from botocore.exceptions import ClientError
from django.conf import settings
from django.core.files import File
from django.core.files.storage import default_storage
from django.core.management.base import BaseCommand

from apps.cms.views import UPLOAD_PREFIX


class Command(BaseCommand):
    help = "Create the MinIO bucket and copy files uploaded before MinIO into it (idempotent)."

    def handle(self, *args, **options):
        if not settings.MINIO_ENDPOINT:
            self.stdout.write("MINIO_ENDPOINT is not set; uploads use the local media folder.")
            return

        client = default_storage.connection.meta.client
        bucket = default_storage.bucket_name
        try:
            client.head_bucket(Bucket=bucket)
        except ClientError as exc:
            if exc.response["ResponseMetadata"]["HTTPStatusCode"] != 404:
                raise
            client.create_bucket(Bucket=bucket)
            self.stdout.write(self.style.SUCCESS(f"Created bucket {bucket}"))

        root = Path(settings.MEDIA_ROOT)
        copied = 0
        for path in (root / UPLOAD_PREFIX).rglob("*"):
            name = path.relative_to(root).as_posix()
            if path.is_file() and not default_storage.exists(name):
                with path.open("rb") as handle:
                    default_storage.save(name, File(handle))
                copied += 1
        self.stdout.write(f"MinIO bucket {bucket} is ready; copied {copied} local file(s).")
