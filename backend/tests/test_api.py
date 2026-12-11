from __future__ import annotations

import tempfile
from decimal import Decimal

from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import override_settings
from rest_framework.test import APITestCase

from apps.accounts.models import User
from apps.cms.models import (
    Category,
    Customer,
    DigitalContract,
    Employee,
    OfferedService,
    Project,
    Request,
)
from apps.portal.models import Client, System

TEST_MEDIA_ROOT = tempfile.mkdtemp(prefix="somsuite-tests-")

PNG_BYTES = b"\x89PNG\r\n\x1a\n" + b"somsuite"


@override_settings(MEDIA_ROOT=TEST_MEDIA_ROOT)
class CmsApiTests(APITestCase):
    def setUp(self):
        self.admin = User.objects.create_user(
            email="admin@test.local",
            password="Passw0rd!",
            name="Admin",
            role="ADMIN",
            is_staff=True,
            is_superuser=True,
        )
        self.category = Category.objects.create(name="Cloud")
        self.project = Project.objects.create(name="Project A", category=self.category)
        self.employee = Employee.objects.create(employee_code="EMP-1", full_name="Amina")
        self.customer = Customer.objects.create(customer_code="CUS-1", company_name="Acme")
        self.service = OfferedService.objects.create(service_code="SVC-1", name="Managed IT")
        self.authenticate()

    def authenticate(self, email="admin@test.local", password="Passw0rd!"):
        response = self.client.post(
            "/auth/login", {"email": email, "password": password}, format="json"
        )
        self.assertEqual(response.status_code, 200, response.content)
        self.token = response.data["token"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {self.token}")

    def logout(self):
        self.client.credentials()

    def test_auth_probe_login_and_me(self):
        self.logout()

        status_response = self.client.get("/auth/status")
        self.assertEqual(status_response.status_code, 200)
        self.assertTrue(status_response.data["cmsAuthEnabled"])

        bad = self.client.post(
            "/auth/login", {"email": "admin@test.local", "password": "wrong"}, format="json"
        )
        self.assertEqual(bad.status_code, 401)
        self.assertIn("error", bad.data)

        self.authenticate()
        me = self.client.get("/auth/me")
        self.assertEqual(me.status_code, 200)
        self.assertEqual(me.data["email"], "admin@test.local")
        self.assertEqual(me.data["role"], "admin")

    def test_client_accounts_cannot_sign_in_to_the_dashboard(self):
        self.logout()
        User.objects.create_user(
            email="client@test.local", password="Passw0rd!", name="Client", role="CLIENT"
        )
        response = self.client.post(
            "/auth/login", {"email": "client@test.local", "password": "Passw0rd!"}, format="json"
        )
        self.assertEqual(response.status_code, 403)
        self.assertNotIn("token", response.data)

    def test_protected_endpoints_require_authentication(self):
        self.logout()
        response = self.client.get("/categories")
        self.assertEqual(response.status_code, 401)
        self.assertIn("error", response.data)

    def test_category_crud(self):
        created = self.client.post("/categories", {"name": "Security"}, format="json")
        self.assertEqual(created.status_code, 201, created.content)
        self.assertEqual(created.data["name"], "Security")

        updated = self.client.patch(
            f"/categories/{created.data['id']}", {"name": "Cyber"}, format="json"
        )
        self.assertEqual(updated.status_code, 200)
        self.assertEqual(updated.data["name"], "Cyber")

        deleted = self.client.delete(f"/categories/{created.data['id']}")
        self.assertEqual(deleted.status_code, 204)

    def test_project_camel_case_payload(self):
        payload = {
            "name": "Project B",
            "categoryId": str(self.category.id),
            "coverImage": "/images/b.png",
            "galleryImages": ["/a.png", "/b.png"],
            "tags": ["cloud", "security"],
            "displayType": "Web App",
        }
        created = self.client.post("/projects", payload, format="json")
        self.assertEqual(created.status_code, 201, created.content)
        self.assertEqual(created.data["name"], "Project B")
        self.assertEqual(str(created.data["categoryId"]), str(self.category.id))
        self.assertEqual(created.data["category"]["name"], "Cloud")
        self.assertEqual(created.data["galleryImages"], ["/a.png", "/b.png"])
        self.assertIn("createdAt", created.data)

    def test_public_project_list_and_request_creation(self):
        self.logout()

        projects = self.client.get("/public/projects")
        self.assertEqual(projects.status_code, 200)
        self.assertGreaterEqual(len(projects.data), 1)

        created = self.client.post(
            "/public/requests",
            {
                "name": "Guest User",
                "service": "Cloud",
                "email": "guest@example.com",
                "description": "Please reach out.",
            },
            format="json",
        )
        self.assertEqual(created.status_code, 201, created.content)
        request_obj = Request.objects.get(id=created.data["id"])
        self.assertEqual(request_obj.project.name, "General Inquiries")
        self.assertEqual(request_obj.project.category.name, "General")
        # The enquiries inbox must never show up in the public portfolio.
        names = [p["name"] for p in self.client.get("/public/projects").data]
        self.assertNotIn("General Inquiries", names)

    def test_digital_contract_public_signing_flow(self):
        created = self.client.post(
            "/digital-contracts",
            {
                "title": "Mutual NDA",
                "content": "Confidential terms...",
                "partyName": "Acme",
                "partyEmail": "dana@acme.example",
                "contractKind": "customer",
                "ceoName": "Somsuite CEO",
            },
            format="json",
        )
        self.assertEqual(created.status_code, 201, created.content)
        token = created.data["shareToken"]
        self.assertTrue(token)

        self.logout()
        public = self.client.get(f"/public/contracts/{token}")
        self.assertEqual(public.status_code, 200)
        self.assertEqual(public.data["title"], "Mutual NDA")
        self.assertFalse(public.data["alreadySigned"])

        signed = self.client.post(
            f"/public/contracts/{token}/sign",
            {"signature": "data:image/png;base64,AAAA"},
            format="json",
        )
        self.assertEqual(signed.status_code, 200, signed.content)
        self.assertTrue(signed.data["ok"])
        self.assertEqual(signed.data["status"], "signed")

        again = self.client.get(f"/public/contracts/{token}")
        self.assertTrue(again.data["alreadySigned"])
        self.assertTrue(again.data["signedAt"])
        self.assertEqual(
            DigitalContract.objects.get(share_token=token).status,
            DigitalContract.Status.SIGNED,
        )

    def test_quotation_totals_and_pdf(self):
        created = self.client.post(
            "/quotations",
            {
                "customerName": "Acme",
                "taxPercent": "10.00",
                "lines": [
                    {"description": "Assessment", "quantity": "2", "unitPrice": "100.00"},
                    {"description": "Onboarding", "quantity": "1", "unitPrice": "50.00"},
                ],
            },
            format="json",
        )
        self.assertEqual(created.status_code, 201, created.content)
        self.assertTrue(created.data["quoteNumber"].startswith("QUO-"))
        self.assertEqual(Decimal(str(created.data["subtotal"])), Decimal("250.00"))
        self.assertEqual(Decimal(str(created.data["total"])), Decimal("275.00"))
        self.assertEqual(len(created.data["lines"]), 2)

        quotation_pdf = self.client.get(f"/quotations/{created.data['id']}/pdf")
        self.assertEqual(quotation_pdf.status_code, 200)
        self.assertEqual(quotation_pdf["Content-Type"], "application/pdf")
        self.assertTrue(quotation_pdf.content.startswith(b"%PDF"))

    def test_contract_pdf(self):
        contract = DigitalContract.objects.create(
            title="Service Agreement",
            content="Terms...",
            customer=self.customer,
            party_name="Acme",
            party_email="dana@acme.example",
        )
        response = self.client.get(f"/digital-contracts/{contract.id}/pdf")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response["Content-Type"], "application/pdf")
        self.assertTrue(response.content.startswith(b"%PDF"))

    def test_upload_and_serve_file(self):
        upload = SimpleUploadedFile("logo.png", PNG_BYTES, content_type="image/png")
        response = self.client.post("/uploads", {"file": upload}, format="multipart")
        self.assertEqual(response.status_code, 200, response.content)
        self.assertTrue(response.data["key"].startswith("images/"))
        self.assertTrue(response.data["url"].startswith("/public/files/"))

        self.logout()
        served = self.client.get(response.data["url"])
        self.assertEqual(served.status_code, 200)
        self.assertIn("immutable", served["Cache-Control"])
        self.assertEqual(b"".join(served.streaming_content), PNG_BYTES)

    def test_upload_extension_comes_from_the_type_and_svg_cannot_run_scripts(self):
        upload = SimpleUploadedFile("evil.html", b"<svg/>", content_type="image/svg+xml")
        url = self.client.post("/uploads", {"file": upload}, format="multipart").data["url"]
        self.assertTrue(url.endswith(".svg"))
        served = self.client.get(url)
        self.assertEqual(served["Content-Type"], "image/svg+xml")
        self.assertIn("sandbox", served["Content-Security-Policy"])
        self.assertEqual(served["X-Content-Type-Options"], "nosniff")

    def test_missing_or_outside_files_are_not_found(self):
        for key in ("images/nope.png", "../../config/settings.py", "images"):
            self.assertEqual(self.client.get(f"/public/files/{key}").status_code, 404, key)

    def test_project_portfolio_fields_and_public_visibility(self):
        created = self.client.post(
            "/projects",
            {
                "name": "Harbour Portal",
                "clientName": "Port Authority",
                "year": "2025",
                "highlights": ["Online permits", "  "],
                "details": [{"label": "Platform", "value": "Next.js"}, {"label": "", "value": ""}],
                "featured": False,
            },
            format="json",
        )
        self.assertEqual(created.status_code, 201, created.content)
        self.assertIsNone(created.data["categoryId"])
        self.assertEqual(created.data["highlights"], ["Online permits"])
        self.assertEqual(created.data["details"], [{"label": "Platform", "value": "Next.js"}])

        bad = self.client.post("/projects", {"name": "X", "details": "nope"}, format="json")
        self.assertEqual(bad.status_code, 400)

        hidden = self.client.post("/projects", {"name": "Draft", "published": False}, format="json")
        self.assertEqual(hidden.status_code, 201)

        self.logout()
        listed = self.client.get("/public/projects")
        names = [p["name"] for p in listed.data]
        self.assertIn("Harbour Portal", names)
        self.assertNotIn("Draft", names)

        featured = self.client.get("/public/projects?featured=1")
        self.assertNotIn("Harbour Portal", [p["name"] for p in featured.data])

        detail = self.client.get(f"/public/projects/{created.data['id']}")
        self.assertEqual(detail.status_code, 200)
        self.assertEqual(detail.data["clientName"], "Port Authority")
        self.assertEqual(self.client.get(f"/public/projects/{hidden.data['id']}").status_code, 404)

    def test_site_content_edit_and_public_read(self):
        empty = self.client.get("/site-content/home")
        self.assertEqual(empty.status_code, 200)
        self.assertEqual(empty.data["data"], {})

        bad = self.client.put("/site-content/home", {"data": "nope"}, format="json")
        self.assertEqual(bad.status_code, 400)

        payload = {"hero": {"title": "Hello", "image": "/public/files/images/x.png"}}
        saved = self.client.put("/site-content/home", {"data": payload}, format="json")
        self.assertEqual(saved.status_code, 200, saved.content)
        self.assertEqual(saved.data["data"], payload)

        self.logout()
        denied = self.client.put("/site-content/home", {"data": {}}, format="json")
        self.assertEqual(denied.status_code, 401)

        public = self.client.get("/public/site-content")
        self.assertEqual(public.status_code, 200)
        self.assertEqual(public.data, {"home": payload})

    def test_upload_rejects_unsupported_type(self):
        upload = SimpleUploadedFile("notes.txt", b"hello", content_type="text/plain")
        response = self.client.post("/uploads", {"file": upload}, format="multipart")
        self.assertEqual(response.status_code, 415)
        self.assertIn("error", response.data)


class PortalApiTests(APITestCase):
    def setUp(self):
        self.client_record = Client.objects.create(
            company_name="Acme", contact_email="ops@acme.example"
        )
        self.client_user = User.objects.create_user(
            email="client@acme.example",
            password="Client@123!",
            name="Ops",
            role="CLIENT",
            client=self.client_record,
        )
        self.admin = User.objects.create_user(
            email="admin@test.local",
            password="Passw0rd!",
            name="Admin",
            role="ADMIN",
            is_staff=True,
        )
        System.objects.create(client=self.client_record, name="ERP", type="ERP")

    def login(self, email, password):
        response = self.client.post(
            "/api/auth/login", {"email": email, "password": password}, format="json"
        )
        self.assertEqual(response.status_code, 200, response.content)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['token']}")
        return response.data

    def test_client_login_and_scoped_data(self):
        payload = self.login("client@acme.example", "Client@123!")
        self.assertEqual(payload["user"]["role"], "CLIENT")
        self.assertEqual(payload["user"]["client"]["companyName"], "Acme")

        data = self.client.get("/api/me/client-data")
        self.assertEqual(data.status_code, 200)
        self.assertEqual(data.data["client"]["companyName"], "Acme")
        self.assertEqual(len(data.data["systems"]), 1)

        systems = self.client.get("/api/systems")
        self.assertEqual(systems.status_code, 200)
        self.assertEqual(len(systems.data), 1)
        self.assertEqual(str(systems.data[0]["clientId"]), str(self.client_record.id))

    def test_client_cannot_manage_other_clients(self):
        other_client = Client.objects.create(company_name="Other")
        self.login("client@acme.example", "Client@123!")

        forbidden = self.client.get(f"/api/clients/{other_client.id}")
        self.assertEqual(forbidden.status_code, 403)

        create_client = self.client.post(
            "/api/clients", {"companyName": "Rogue"}, format="json"
        )
        self.assertEqual(create_client.status_code, 403)

    def test_admin_can_create_system_for_client(self):
        self.login("admin@test.local", "Passw0rd!")
        created = self.client.post(
            "/api/systems",
            {"clientId": str(self.client_record.id), "name": "New CRM", "type": "CRM"},
            format="json",
        )
        self.assertEqual(created.status_code, 201, created.content)
        self.assertEqual(str(created.data["clientId"]), str(self.client_record.id))
        self.assertEqual(System.objects.filter(name="New CRM").count(), 1)

    def test_portal_users_admin_creates_user_with_password(self):
        self.login("admin@test.local", "Passw0rd!")
        created = self.client.post(
            "/api/users",
            {
                "name": "New Client",
                "email": "new@acme.example",
                "role": "CLIENT",
                "clientId": str(self.client_record.id),
                "password": "NewClient@123",
            },
            format="json",
        )
        self.assertEqual(created.status_code, 201, created.content)
        self.assertEqual(created.data["email"], "new@acme.example")
        self.assertNotIn("password", created.data)
        self.assertEqual(str(created.data["clientId"]), str(self.client_record.id))
