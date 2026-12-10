"""Reusable abstract models used across the backend."""

from __future__ import annotations

import uuid

from django.db import models


class UUIDModel(models.Model):
    """Model whose primary key is a UUID (serialised as a string in JSON)."""

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    class Meta:
        abstract = True


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class UUIDTimeStampedModel(UUIDModel, TimeStampedModel):
    class Meta:
        abstract = True
