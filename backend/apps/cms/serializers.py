from __future__ import annotations

from django.db import transaction
from django.utils import timezone
from rest_framework import serializers

from apps.cms.models import (
    Category,
    Customer,
    DigitalContract,
    Employee,
    OfferedService,
    Project,
    Quotation,
    QuotationLine,
    Request,
    SalaryRecord,
)
from apps.common.serializers import CamelCaseMixin


class CategorySerializer(CamelCaseMixin, serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "created_at", "updated_at"]
        read_only_fields = ["id", "created_at", "updated_at"]


class ProjectSerializer(CamelCaseMixin, serializers.ModelSerializer):
    category_id = serializers.PrimaryKeyRelatedField(
        source="category",
        queryset=Category.objects.all(),
        required=False,
        allow_null=True,
    )
    category = CategorySerializer(read_only=True)
    image = serializers.CharField(write_only=True, required=False, allow_blank=True)

    class Meta:
        model = Project
        fields = [
            "id",
            "name",
            "description",
            "cover_image",
            "image",
            "gallery_images",
            "tags",
            "category_id",
            "category",
            "project_link",
            "badge",
            "icon_url",
            "display_type",
            "client_name",
            "year",
            "location",
            "body",
            "highlights",
            "details",
            "accent_color",
            "featured",
            "published",
            "sort_order",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]

    @staticmethod
    def _string_list(value, field: str) -> list[str]:
        if not isinstance(value, list) or not all(isinstance(v, str) for v in value):
            raise serializers.ValidationError({field: "Must be a list of strings."})
        return [v.strip() for v in value if v.strip()]

    def validate_gallery_images(self, value):
        return self._string_list(value, "galleryImages")

    def validate_tags(self, value):
        return self._string_list(value, "tags")

    def validate_highlights(self, value):
        return self._string_list(value, "highlights")

    def validate_details(self, value):
        if not isinstance(value, list):
            raise serializers.ValidationError("Must be a list of {label, value} items.")
        cleaned = []
        for item in value:
            if not isinstance(item, dict):
                raise serializers.ValidationError("Each detail must be {label, value}.")
            label = str(item.get("label", "")).strip()
            val = str(item.get("value", "")).strip()
            if label or val:
                cleaned.append({"label": label, "value": val})
        return cleaned

    def validate(self, attrs):
        fallback = attrs.pop("image", "")
        if fallback and not attrs.get("cover_image"):
            attrs["cover_image"] = fallback
        return attrs


class RequestSerializer(CamelCaseMixin, serializers.ModelSerializer):
    project_id = serializers.PrimaryKeyRelatedField(
        source="project", queryset=Project.objects.all()
    )
    project = ProjectSerializer(read_only=True)

    class Meta:
        model = Request
        fields = [
            "id",
            "name",
            "service",
            "description",
            "project_id",
            "project",
            "email",
            "phone",
            "company",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]


class PublicRequestSerializer(CamelCaseMixin, serializers.ModelSerializer):
    project_id = serializers.PrimaryKeyRelatedField(
        source="project",
        queryset=Project.objects.all(),
        required=False,
        allow_null=True,
    )

    class Meta:
        model = Request
        fields = [
            "id",
            "name",
            "service",
            "description",
            "project_id",
            "project",
            "email",
            "phone",
            "company",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "project", "created_at", "updated_at"]


class EmployeeSerializer(CamelCaseMixin, serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = [
            "id",
            "employee_code",
            "full_name",
            "email",
            "phone",
            "job_title",
            "department",
            "street_address",
            "city",
            "country",
            "hire_date",
            "national_id",
            "emergency_contact_name",
            "emergency_contact_phone",
            "notes",
            "status",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]


class CustomerSerializer(CamelCaseMixin, serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = [
            "id",
            "customer_code",
            "company_name",
            "legal_name",
            "contact_name",
            "email",
            "phone",
            "alternate_phone",
            "website",
            "tax_id",
            "customer_type",
            "industry",
            "billing_street",
            "billing_city",
            "billing_state_province",
            "billing_postal_code",
            "billing_country",
            "shipping_street",
            "shipping_city",
            "shipping_state_province",
            "shipping_postal_code",
            "shipping_country",
            "notes",
            "status",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]


class OfferedServiceSerializer(CamelCaseMixin, serializers.ModelSerializer):
    class Meta:
        model = OfferedService
        fields = [
            "id",
            "service_code",
            "name",
            "tagline",
            "description",
            "deliverables",
            "prerequisites",
            "process_notes",
            "typical_duration",
            "starting_price",
            "currency",
            "icon_url",
            "hero_image_url",
            "tags",
            "status",
            "sort_order",
            "internal_notes",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]

    def validate_tags(self, value):
        if value in (None, ""):
            return []
        if not isinstance(value, list):
            raise serializers.ValidationError("tags must be a list of strings")
        return [str(item) for item in value]


class EmployeeBriefSerializer(CamelCaseMixin, serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = ["id", "employee_code", "full_name"]


class CustomerBriefSerializer(CamelCaseMixin, serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = ["id", "customer_code", "company_name"]


class OfferedServiceBriefSerializer(CamelCaseMixin, serializers.ModelSerializer):
    class Meta:
        model = OfferedService
        fields = ["id", "service_code", "name"]


class DigitalContractSerializer(CamelCaseMixin, serializers.ModelSerializer):
    employee_id = serializers.PrimaryKeyRelatedField(
        source="employee",
        queryset=Employee.objects.all(),
        required=False,
        allow_null=True,
    )
    customer_id = serializers.PrimaryKeyRelatedField(
        source="customer",
        queryset=Customer.objects.all(),
        required=False,
        allow_null=True,
    )
    offered_service_id = serializers.PrimaryKeyRelatedField(
        source="offered_service",
        queryset=OfferedService.objects.all(),
        required=False,
        allow_null=True,
    )
    employee = EmployeeBriefSerializer(read_only=True)
    customer = CustomerBriefSerializer(read_only=True)
    offered_service = OfferedServiceBriefSerializer(read_only=True)

    class Meta:
        model = DigitalContract
        fields = [
            "id",
            "employee_id",
            "employee",
            "customer_id",
            "customer",
            "offered_service_id",
            "offered_service",
            "contract_kind",
            "share_token",
            "title",
            "party_name",
            "party_email",
            "content",
            "status",
            "ceo_name",
            "ceo_signature",
            "party_signature",
            "signed_at",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "share_token", "created_at", "updated_at"]


class PublicContractSerializer(serializers.Serializer):
    title = serializers.CharField()
    content = serializers.CharField()
    partyName = serializers.CharField(source="party_name", allow_blank=True)
    partyEmail = serializers.CharField(source="party_email", allow_blank=True)
    contractKind = serializers.CharField(source="contract_kind")
    status = serializers.CharField()
    ceoName = serializers.CharField(source="ceo_name", allow_blank=True)
    alreadySigned = serializers.BooleanField()
    signedAt = serializers.CharField(allow_blank=True, required=False)
    employeeName = serializers.CharField(allow_blank=True, required=False)


class SalarySerializer(CamelCaseMixin, serializers.ModelSerializer):
    employee_id = serializers.PrimaryKeyRelatedField(
        source="employee", queryset=Employee.objects.all()
    )
    employee = EmployeeBriefSerializer(read_only=True)

    class Meta:
        model = SalaryRecord
        fields = [
            "id",
            "employee_id",
            "employee",
            "amount",
            "currency",
            "period",
            "paid",
            "notes",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]


class QuotationLineSerializer(CamelCaseMixin, serializers.ModelSerializer):
    line_total = serializers.SerializerMethodField()
    quotation_id = serializers.UUIDField(read_only=True)

    class Meta:
        model = QuotationLine
        fields = [
            "id",
            "quotation_id",
            "description",
            "quantity",
            "unit_price",
            "sort_order",
            "line_total",
        ]
        read_only_fields = ["id", "line_total"]

    def get_line_total(self, obj: QuotationLine):
        return obj.quantity * obj.unit_price


class QuotationSerializer(CamelCaseMixin, serializers.ModelSerializer):
    lines = QuotationLineSerializer(many=True)
    subtotal = serializers.SerializerMethodField()
    tax_amount = serializers.SerializerMethodField()
    total = serializers.SerializerMethodField()

    class Meta:
        model = Quotation
        fields = [
            "id",
            "quote_number",
            "customer_name",
            "customer_email",
            "customer_company",
            "customer_address",
            "tax_percent",
            "valid_until",
            "status",
            "notes",
            "lines",
            "subtotal",
            "tax_amount",
            "total",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "quote_number", "created_at", "updated_at"]

    def get_subtotal(self, obj: Quotation):
        return sum((line.quantity * line.unit_price for line in obj.lines.all()), start=0)

    def get_tax_amount(self, obj: Quotation):
        return (self.get_subtotal(obj) * obj.tax_percent) / 100

    def get_total(self, obj: Quotation):
        return self.get_subtotal(obj) + self.get_tax_amount(obj)

    def validate_lines(self, value):
        if not value:
            raise serializers.ValidationError("At least one line is required.")
        for line in value:
            if line.get("quantity", 0) <= 0:
                raise serializers.ValidationError("Line quantity must be greater than zero.")
            if line.get("unit_price", 0) < 0:
                raise serializers.ValidationError("Line unit price cannot be negative.")
        return value

    @staticmethod
    def _next_quote_number() -> str:
        year = timezone.now().year
        prefix = f"QUO-{year}-"
        last = (
            Quotation.objects.filter(quote_number__startswith=prefix)
            .order_by("-quote_number")
            .first()
        )
        sequence = 1
        if last:
            try:
                sequence = int(last.quote_number.rsplit("-", 1)[-1]) + 1
            except (TypeError, ValueError):
                sequence = Quotation.objects.filter(quote_number__startswith=prefix).count() + 1
        return f"{prefix}{sequence:04d}"

    @transaction.atomic
    def create(self, validated_data):
        lines_data = validated_data.pop("lines", [])
        validated_data["quote_number"] = self._next_quote_number()
        quotation = Quotation.objects.create(**validated_data)
        QuotationLine.objects.bulk_create(
            [
                QuotationLine(quotation=quotation, sort_order=index, **line)
                for index, line in enumerate(lines_data)
            ]
        )
        return quotation

    @transaction.atomic
    def update(self, instance, validated_data):
        lines_data = validated_data.pop("lines", None)
        for field, value in validated_data.items():
            setattr(instance, field, value)
        instance.save()
        if lines_data is not None:
            instance.lines.all().delete()
            QuotationLine.objects.bulk_create(
                [
                    QuotationLine(quotation=instance, sort_order=index, **line)
                    for index, line in enumerate(lines_data)
                ]
            )
        return instance
