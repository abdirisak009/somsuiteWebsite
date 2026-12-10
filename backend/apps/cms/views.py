from __future__ import annotations

import json
import mimetypes
import os
import secrets
from datetime import datetime, timezone as dt_timezone
from pathlib import Path

from django.conf import settings
from django.db import transaction
from django.http import FileResponse, Http404, HttpResponse
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import generics, status
from rest_framework.exceptions import ValidationError
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.cms import pdf
from apps.cms.models import (
    Category,
    Customer,
    DigitalContract,
    Employee,
    OfferedService,
    Project,
    Quotation,
    Request,
    SalaryRecord,
    SiteContent,
)
from apps.cms.serializers import (
    CategorySerializer,
    CustomerSerializer,
    DigitalContractSerializer,
    EmployeeSerializer,
    OfferedServiceSerializer,
    ProjectSerializer,
    PublicRequestSerializer,
    QuotationSerializer,
    RequestSerializer,
    SalarySerializer,
)
from apps.common.notifications import notify_new_request
from apps.common.permissions import IsAdminOrStaff


class CmsViewMixin:
    permission_classes = [IsAuthenticated, IsAdminOrStaff]


class HealthView(APIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({"status": "ok", "service": "somsuite-backend"})


# ---------------------------------------------------------------------------
# Categories
# ---------------------------------------------------------------------------
class CategoryListCreateView(CmsViewMixin, generics.ListCreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class CategoryDetailView(CmsViewMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


# ---------------------------------------------------------------------------
# Projects
# ---------------------------------------------------------------------------
class ProjectListCreateView(CmsViewMixin, generics.ListCreateAPIView):
    serializer_class = ProjectSerializer

    def get_queryset(self):
        queryset = Project.objects.select_related("category").all()
        category_id = self.request.query_params.get("categoryId") or self.request.query_params.get(
            "category_id"
        )
        if category_id:
            queryset = queryset.filter(category_id=category_id)
        return queryset


class ProjectDetailView(CmsViewMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = Project.objects.select_related("category").all()
    serializer_class = ProjectSerializer


# ---------------------------------------------------------------------------
# Requests (enquiries)
# ---------------------------------------------------------------------------
class RequestListCreateView(CmsViewMixin, generics.ListCreateAPIView):
    serializer_class = RequestSerializer

    def get_queryset(self):
        queryset = Request.objects.select_related("project").all()
        project_id = self.request.query_params.get("projectId") or self.request.query_params.get(
            "project_id"
        )
        if project_id:
            queryset = queryset.filter(project_id=project_id)
        return queryset


class RequestDetailView(CmsViewMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = Request.objects.select_related("project").all()
    serializer_class = RequestSerializer


# ---------------------------------------------------------------------------
# Employees
# ---------------------------------------------------------------------------
class EmployeeListCreateView(CmsViewMixin, generics.ListCreateAPIView):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer


class EmployeeDetailView(CmsViewMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer


# ---------------------------------------------------------------------------
# Customers
# ---------------------------------------------------------------------------
class CustomerListCreateView(CmsViewMixin, generics.ListCreateAPIView):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer


class CustomerDetailView(CmsViewMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer


# ---------------------------------------------------------------------------
# Offered services
# ---------------------------------------------------------------------------
class OfferedServiceListCreateView(CmsViewMixin, generics.ListCreateAPIView):
    queryset = OfferedService.objects.all()
    serializer_class = OfferedServiceSerializer


class OfferedServiceDetailView(CmsViewMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = OfferedService.objects.all()
    serializer_class = OfferedServiceSerializer


# ---------------------------------------------------------------------------
# Digital contracts
# ---------------------------------------------------------------------------
class DigitalContractListCreateView(CmsViewMixin, generics.ListCreateAPIView):
    queryset = DigitalContract.objects.select_related(
        "employee", "customer", "offered_service"
    ).all()
    serializer_class = DigitalContractSerializer


class DigitalContractDetailView(CmsViewMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = DigitalContract.objects.select_related(
        "employee", "customer", "offered_service"
    ).all()
    serializer_class = DigitalContractSerializer


class DigitalContractPdfView(CmsViewMixin, APIView):
    def get(self, request, pk):
        contract = get_object_or_404(
            DigitalContract.objects.select_related("employee", "customer", "offered_service"),
            pk=pk,
        )
        data = pdf.contract_pdf(contract)
        response = HttpResponse(data, content_type="application/pdf")
        response["Content-Disposition"] = f'attachment; filename="contract-{contract.id}.pdf"'
        return response


# ---------------------------------------------------------------------------
# Salaries
# ---------------------------------------------------------------------------
class SalaryListCreateView(CmsViewMixin, generics.ListCreateAPIView):
    serializer_class = SalarySerializer

    def get_queryset(self):
        queryset = SalaryRecord.objects.select_related("employee").all()
        employee_id = self.request.query_params.get("employeeId") or self.request.query_params.get(
            "employee_id"
        )
        if employee_id:
            queryset = queryset.filter(employee_id=employee_id)
        return queryset


class SalaryDetailView(CmsViewMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = SalaryRecord.objects.select_related("employee").all()
    serializer_class = SalarySerializer


# ---------------------------------------------------------------------------
# Quotations
# ---------------------------------------------------------------------------
class QuotationListCreateView(CmsViewMixin, generics.ListCreateAPIView):
    queryset = Quotation.objects.prefetch_related("lines").all()
    serializer_class = QuotationSerializer


class QuotationDetailView(CmsViewMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = Quotation.objects.prefetch_related("lines").all()
    serializer_class = QuotationSerializer


class QuotationPdfView(CmsViewMixin, APIView):
    def get(self, request, pk):
        quotation = get_object_or_404(
            Quotation.objects.prefetch_related("lines"), pk=pk
        )
        data = pdf.quotation_pdf(quotation)
        filename = quotation.quote_number.replace("/", "-")
        response = HttpResponse(data, content_type="application/pdf")
        response["Content-Disposition"] = f'attachment; filename="quotation-{filename}.pdf"'
        return response


# ---------------------------------------------------------------------------
# Public (marketing site) — no authentication
# ---------------------------------------------------------------------------
class PublicCategoryListView(generics.ListAPIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class PublicProjectDetailView(generics.RetrieveAPIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]
    serializer_class = ProjectSerializer
    queryset = Project.objects.select_related("category").filter(published=True)


class PublicProjectListView(generics.ListAPIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]
    serializer_class = ProjectSerializer

    def get_queryset(self):
        queryset = Project.objects.select_related("category").filter(published=True)
        if self.request.query_params.get("featured") in ("1", "true"):
            queryset = queryset.filter(featured=True)
        category_id = self.request.query_params.get("categoryId") or self.request.query_params.get(
            "category_id"
        )
        if category_id:
            queryset = queryset.filter(category_id=category_id)
        return queryset


def _general_inquiries_project() -> Project:
    category, _ = Category.objects.get_or_create(name="General")
    project, _ = Project.objects.get_or_create(
        category=category,
        name="General Inquiries",
        defaults={
            "description": "Website contact form submissions.",
            "badge": "Enquiry",
            "display_type": "Contact",
        },
    )
    return project


class PublicRequestCreateView(generics.CreateAPIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]
    serializer_class = PublicRequestSerializer

    def perform_create(self, serializer):
        project = serializer.validated_data.get("project")
        if project is None:
            project = _general_inquiries_project()
        item = serializer.save(project=project)
        notify_new_request(item)


def _public_contract_payload(contract: DigitalContract) -> dict:
    payload = {
        "title": contract.title,
        "content": contract.content,
        "partyName": contract.party_name,
        "partyEmail": contract.party_email,
        "contractKind": contract.contract_kind,
        "status": contract.status,
        "ceoName": contract.ceo_name,
        "alreadySigned": bool(
            contract.status == DigitalContract.Status.SIGNED and contract.party_signature.strip()
        ),
    }
    if contract.signed_at:
        payload["signedAt"] = contract.signed_at.isoformat().replace("+00:00", "Z")
    if contract.employee_id:
        payload["employeeName"] = contract.employee.full_name
    return payload


class PublicContractView(APIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]

    def get(self, request, token):
        contract = get_object_or_404(
            DigitalContract.objects.select_related("employee"), share_token=token
        )
        return Response(_public_contract_payload(contract))


class PublicContractSignView(APIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]

    def post(self, request, token):
        signature = str(request.data.get("signature", "")).strip()
        if not signature:
            raise ValidationError({"error": "A signature is required."})

        with transaction.atomic():
            contract = get_object_or_404(
                DigitalContract.objects.select_for_update(), share_token=token
            )
            if contract.status != DigitalContract.Status.SIGNED:
                contract.party_signature = signature
                contract.status = DigitalContract.Status.SIGNED
                contract.signed_at = timezone.now()
                contract.save(update_fields=["party_signature", "status", "signed_at", "updated_at"])

        return Response({"ok": True, "status": contract.status})


# ---------------------------------------------------------------------------
# Uploads
# ---------------------------------------------------------------------------
MAX_UPLOAD_BYTES = 20 * 1024 * 1024
UPLOAD_FOLDERS = {
    "image/png": "images",
    "image/jpeg": "images",
    "image/jpg": "images",
    "image/webp": "images",
    "image/gif": "images",
    "image/svg+xml": "images",
    "application/pdf": "pdfs",
}


def _upload_root() -> Path:
    return Path(settings.MEDIA_ROOT) / "uploads"


class UploadView(CmsViewMixin, APIView):
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        upload = request.FILES.get("file")
        if upload is None:
            raise ValidationError({"error": "Missing 'file' in multipart form."})
        if upload.size > MAX_UPLOAD_BYTES:
            return Response(
                {"error": "File exceeds the 20MB limit."},
                status=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            )

        content_type = (upload.content_type or "").lower().strip()
        folder = UPLOAD_FOLDERS.get(content_type)
        if not folder:
            return Response(
                {"error": "Unsupported file type (images and PDF only)."},
                status=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            )

        extension = os.path.splitext(upload.name or "")[1].lower()
        stamp = datetime.now(tz=dt_timezone.utc).strftime("%Y/%m")
        key = f"{folder}/{stamp}/{secrets.token_hex(12)}{extension}"
        target = _upload_root() / key
        target.parent.mkdir(parents=True, exist_ok=True)
        with open(target, "wb") as handle:
            for chunk in upload.chunks():
                handle.write(chunk)

        return Response(
            {
                "key": key,
                "url": f"/public/files/{key}",
                "contentType": content_type,
            }
        )


class ServeFileView(APIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]

    def get(self, request, key: str):
        key = key.lstrip("/")
        base = _upload_root().resolve()
        target = (base / key).resolve()
        if base not in target.parents and target != base:
            raise Http404("File not found")
        if not target.is_file():
            raise Http404("File not found")

        content_type = mimetypes.guess_type(str(target))[0] or "application/octet-stream"
        response = FileResponse(open(target, "rb"), content_type=content_type)
        response["Cache-Control"] = "public, max-age=31536000, immutable"
        return response


# ---------------------------------------------------------------------------
# Site content (marketing pages editable from the dashboard)
# ---------------------------------------------------------------------------
MAX_SITE_CONTENT_BYTES = 2 * 1024 * 1024


def _validated_content(request) -> dict:
    data = request.data.get("data") if isinstance(request.data, dict) else None
    if not isinstance(data, dict):
        raise ValidationError({"error": "Body must be {\"data\": {...}}."})
    if len(json.dumps(data)) > MAX_SITE_CONTENT_BYTES:
        raise ValidationError({"error": "Content is too large (2MB limit)."})
    return data


class PublicSiteContentListView(APIView):
    """Every page's saved content as ``{key: data}`` — read by the website."""

    authentication_classes: list = []
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({row.key: row.data for row in SiteContent.objects.all()})


class SiteContentDetailView(CmsViewMixin, APIView):
    def get(self, request, key: str):
        row = SiteContent.objects.filter(key=key).first()
        return Response(
            {
                "key": key,
                "data": row.data if row else {},
                "updatedAt": row.updated_at if row else None,
            }
        )

    def put(self, request, key: str):
        data = _validated_content(request)
        row, _ = SiteContent.objects.update_or_create(key=key, defaults={"data": data})
        return Response({"key": row.key, "data": row.data, "updatedAt": row.updated_at})

    def delete(self, request, key: str):
        SiteContent.objects.filter(key=key).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
