from __future__ import annotations

import uuid

from django.db import models

from apps.common.models import UUIDModel, UUIDTimeStampedModel


def generate_share_token() -> str:
    return uuid.uuid4().hex


class Category(UUIDTimeStampedModel):
    name = models.CharField(max_length=255)

    class Meta:
        ordering = ["name"]
        verbose_name_plural = "categories"

    def __str__(self) -> str:
        return self.name


class Project(UUIDTimeStampedModel):
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True, default="")
    cover_image = models.TextField(blank=True, default="")
    gallery_images = models.JSONField(default=list, blank=True)
    tags = models.JSONField(default=list, blank=True)
    category = models.ForeignKey(
        Category, on_delete=models.SET_NULL, null=True, blank=True, related_name="projects"
    )
    project_link = models.CharField(max_length=2048, blank=True, default="")
    badge = models.CharField(max_length=255, blank=True, default="")
    icon_url = models.CharField(max_length=2048, blank=True, default="")
    display_type = models.CharField(max_length=128, blank=True, default="")
    # Portfolio details (shown on the public project page).
    client_name = models.CharField(max_length=255, blank=True, default="")
    year = models.CharField(max_length=32, blank=True, default="")
    location = models.CharField(max_length=255, blank=True, default="")
    body = models.TextField(blank=True, default="")
    highlights = models.JSONField(default=list, blank=True)
    #: Free-form facts: [{"label": "Platform", "value": "Next.js"}, ...]
    details = models.JSONField(default=list, blank=True)
    accent_color = models.CharField(max_length=16, blank=True, default="")
    featured = models.BooleanField(default=True)
    published = models.BooleanField(default=True)
    sort_order = models.IntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "-created_at"]

    def __str__(self) -> str:
        return self.name


class Request(UUIDTimeStampedModel):
    name = models.CharField(max_length=255)
    service = models.CharField(max_length=255)
    description = models.TextField(blank=True, default="")
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="requests")
    email = models.EmailField(blank=True, default="")
    phone = models.CharField(max_length=64, blank=True, default="")
    company = models.CharField(max_length=255, blank=True, default="")

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.name} — {self.service}"


class Employee(UUIDTimeStampedModel):
    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        INACTIVE = "inactive", "Inactive"

    employee_code = models.CharField(max_length=32, unique=True, db_index=True)
    full_name = models.CharField(max_length=255)
    email = models.EmailField(blank=True, default="")
    phone = models.CharField(max_length=64, blank=True, default="")
    job_title = models.CharField(max_length=128, blank=True, default="")
    department = models.CharField(max_length=128, blank=True, default="")
    street_address = models.CharField(max_length=255, blank=True, default="")
    city = models.CharField(max_length=128, blank=True, default="")
    country = models.CharField(max_length=128, blank=True, default="")
    hire_date = models.DateField(null=True, blank=True)
    national_id = models.CharField(max_length=64, blank=True, default="")
    emergency_contact_name = models.CharField(max_length=128, blank=True, default="")
    emergency_contact_phone = models.CharField(max_length=64, blank=True, default="")
    notes = models.TextField(blank=True, default="")
    status = models.CharField(max_length=32, choices=Status.choices, default=Status.ACTIVE)

    class Meta:
        ordering = ["full_name"]

    def __str__(self) -> str:
        return f"{self.full_name} ({self.employee_code})"


class Customer(UUIDTimeStampedModel):
    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        INACTIVE = "inactive", "Inactive"
        LEAD = "lead", "Lead"

    customer_code = models.CharField(max_length=32, unique=True, db_index=True)
    company_name = models.CharField(max_length=255, blank=True, default="")
    legal_name = models.CharField(max_length=255, blank=True, default="")
    contact_name = models.CharField(max_length=255, blank=True, default="")
    email = models.EmailField(blank=True, default="")
    phone = models.CharField(max_length=64, blank=True, default="")
    alternate_phone = models.CharField(max_length=64, blank=True, default="")
    website = models.CharField(max_length=255, blank=True, default="")
    tax_id = models.CharField(max_length=64, blank=True, default="")
    customer_type = models.CharField(max_length=32, default="company")
    industry = models.CharField(max_length=128, blank=True, default="")
    billing_street = models.CharField(max_length=255, blank=True, default="")
    billing_city = models.CharField(max_length=128, blank=True, default="")
    billing_state_province = models.CharField(max_length=128, blank=True, default="")
    billing_postal_code = models.CharField(max_length=32, blank=True, default="")
    billing_country = models.CharField(max_length=128, blank=True, default="")
    shipping_street = models.CharField(max_length=255, blank=True, default="")
    shipping_city = models.CharField(max_length=128, blank=True, default="")
    shipping_state_province = models.CharField(max_length=128, blank=True, default="")
    shipping_postal_code = models.CharField(max_length=32, blank=True, default="")
    shipping_country = models.CharField(max_length=128, blank=True, default="")
    notes = models.TextField(blank=True, default="")
    status = models.CharField(max_length=32, choices=Status.choices, default=Status.ACTIVE)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.company_name or self.customer_code


class OfferedService(UUIDTimeStampedModel):
    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        ARCHIVED = "archived", "Archived"

    service_code = models.CharField(max_length=32, unique=True, db_index=True)
    name = models.CharField(max_length=255)
    tagline = models.CharField(max_length=512, blank=True, default="")
    description = models.TextField(blank=True, default="")
    deliverables = models.TextField(blank=True, default="")
    prerequisites = models.TextField(blank=True, default="")
    process_notes = models.TextField(blank=True, default="")
    typical_duration = models.CharField(max_length=128, blank=True, default="")
    starting_price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    currency = models.CharField(max_length=8, default="USD")
    icon_url = models.CharField(max_length=2048, blank=True, default="")
    hero_image_url = models.CharField(max_length=2048, blank=True, default="")
    tags = models.JSONField(default=list, blank=True)
    status = models.CharField(max_length=32, choices=Status.choices, default=Status.ACTIVE)
    sort_order = models.IntegerField(default=0)
    internal_notes = models.TextField(blank=True, default="")

    class Meta:
        ordering = ["sort_order", "name"]

    def __str__(self) -> str:
        return self.name


class DigitalContract(UUIDTimeStampedModel):
    class Kind(models.TextChoices):
        CUSTOMER = "customer", "Customer"
        EMPLOYEE = "employee", "Employee"

    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        SENT = "sent", "Sent"
        SIGNED = "signed", "Signed"

    employee = models.ForeignKey(
        Employee, null=True, blank=True, on_delete=models.SET_NULL, related_name="contracts"
    )
    customer = models.ForeignKey(
        Customer, null=True, blank=True, on_delete=models.SET_NULL, related_name="contracts"
    )
    offered_service = models.ForeignKey(
        OfferedService,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="contracts",
    )
    contract_kind = models.CharField(max_length=24, choices=Kind.choices, default=Kind.CUSTOMER)
    share_token = models.CharField(
        max_length=64, unique=True, default=generate_share_token, db_index=True
    )
    title = models.CharField(max_length=255)
    party_name = models.CharField(max_length=255, blank=True, default="")
    party_email = models.EmailField(blank=True, default="")
    content = models.TextField()
    status = models.CharField(max_length=32, choices=Status.choices, default=Status.DRAFT)
    ceo_name = models.CharField(max_length=255, blank=True, default="")
    ceo_signature = models.TextField(blank=True, default="")
    party_signature = models.TextField(blank=True, default="")
    signed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.title


class SalaryRecord(UUIDTimeStampedModel):
    employee = models.ForeignKey(
        Employee, on_delete=models.CASCADE, related_name="salaries"
    )
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    currency = models.CharField(max_length=8, default="USD")
    period = models.CharField(max_length=16)
    paid = models.BooleanField(default=False)
    notes = models.TextField(blank=True, default="")

    class Meta:
        ordering = ["-period", "-created_at"]

    def __str__(self) -> str:
        return f"{self.employee.full_name} — {self.period}"


class Quotation(UUIDTimeStampedModel):
    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        SENT = "sent", "Sent"
        ACCEPTED = "accepted", "Accepted"

    quote_number = models.CharField(max_length=32, unique=True, db_index=True)
    customer_name = models.CharField(max_length=255)
    customer_email = models.EmailField(blank=True, default="")
    customer_company = models.CharField(max_length=255, blank=True, default="")
    customer_address = models.TextField(blank=True, default="")
    tax_percent = models.DecimalField(max_digits=6, decimal_places=2, default=0)
    valid_until = models.DateField(null=True, blank=True)
    status = models.CharField(max_length=32, choices=Status.choices, default=Status.DRAFT)
    notes = models.TextField(blank=True, default="")

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.quote_number

    @property
    def subtotal(self):
        return sum((line.line_total for line in self.lines.all()), start=0)

    @property
    def tax_amount(self):
        return (self.subtotal * self.tax_percent) / 100

    @property
    def total(self):
        return self.subtotal + self.tax_amount


class QuotationLine(UUIDModel):
    quotation = models.ForeignKey(Quotation, on_delete=models.CASCADE, related_name="lines")
    description = models.TextField()
    quantity = models.DecimalField(max_digits=12, decimal_places=2)
    unit_price = models.DecimalField(max_digits=12, decimal_places=2)
    sort_order = models.IntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "id"]

    @property
    def line_total(self):
        return self.quantity * self.unit_price


class SiteContent(models.Model):
    """Editable marketing-site content for one page (or shared block).

    ``key`` names the page (``home``, ``about``, ``footer`` …) and ``data`` holds
    an arbitrary JSON document. The frontend deep-merges it over the page's
    built-in defaults, so only edited fields need to be stored.
    """

    key = models.SlugField(max_length=100, primary_key=True)
    data = models.JSONField(default=dict, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["key"]

    def __str__(self) -> str:
        return self.key
