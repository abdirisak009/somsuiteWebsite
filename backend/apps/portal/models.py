from __future__ import annotations

from django.db import models

from apps.common.models import UUIDModel, UUIDTimeStampedModel


class Client(UUIDTimeStampedModel):
    """A customer company using the client portal."""

    company_name = models.CharField(max_length=255)
    contact_email = models.EmailField()
    phone = models.CharField(max_length=64, blank=True, default="")

    class Meta:
        ordering = ["company_name"]
        verbose_name = "client"
        verbose_name_plural = "clients"

    def __str__(self) -> str:
        return self.company_name


class System(UUIDTimeStampedModel):
    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        MAINTENANCE = "maintenance", "Maintenance"
        INACTIVE = "inactive", "Inactive"

    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name="systems")
    name = models.CharField(max_length=255)
    type = models.CharField(max_length=64)
    status = models.CharField(max_length=32, choices=Status.choices, default=Status.ACTIVE)
    domain = models.CharField(max_length=255, blank=True, default="")
    notes = models.TextField(blank=True, default="")

    class Meta:
        ordering = ["name"]

    def __str__(self) -> str:
        return self.name


class Website(UUIDTimeStampedModel):
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name="websites")
    domain = models.CharField(max_length=255)
    tech_stack = models.CharField(max_length=255, blank=True, default="")

    class Meta:
        ordering = ["domain"]

    def __str__(self) -> str:
        return self.domain


class ClientService(UUIDTimeStampedModel):
    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        PENDING = "pending", "Pending"
        EXPIRED = "expired", "Expired"

    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name="services")
    type = models.CharField(max_length=128)
    status = models.CharField(max_length=32, choices=Status.choices, default=Status.ACTIVE)
    start_date = models.DateField(null=True, blank=True)
    expiry_date = models.DateField(null=True, blank=True)

    class Meta:
        ordering = ["-start_date"]

    def __str__(self) -> str:
        return f"{self.type} — {self.client.company_name}"


class SupportMessage(UUIDModel):
    client = models.ForeignKey(
        Client, on_delete=models.CASCADE, related_name="support_messages"
    )
    subject = models.CharField(max_length=255)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.subject
