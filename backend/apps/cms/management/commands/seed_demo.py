from __future__ import annotations

from datetime import date
from decimal import Decimal

from django.core.management.base import BaseCommand
from django.db import transaction

from apps.accounts.models import User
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
from apps.portal.models import Client, ClientService, SupportMessage, System, Website


class Command(BaseCommand):
    help = "Seed the database with realistic demo data for the dashboard and portal."

    @transaction.atomic
    def handle(self, *args, **options):
        admin, created = User.objects.get_or_create(
            email="admin@somsuite.local",
            defaults={"name": "Somsuite Admin", "role": "ADMIN", "is_staff": True, "is_superuser": True},
        )
        if created:
            admin.set_password("Admin@12345")
            admin.save(update_fields=["password"])

        client, _ = Client.objects.get_or_create(
            company_name="Acme Manufacturing",
            defaults={"contact_email": "ops@acme.example", "phone": "+1 (404) 555-0110"},
        )
        client_user, created_client_user = User.objects.get_or_create(
            email="client@acme.example",
            defaults={"name": "Acme Operations", "role": "CLIENT", "client": client},
        )
        if created_client_user:
            client_user.set_password("Client@12345")
            client_user.save(update_fields=["password"])
        elif client_user.client_id != client.id:
            client_user.client = client
            client_user.save(update_fields=["client"])

        System.objects.get_or_create(
            client=client,
            name="AsuiteERP Production",
            defaults={"type": "ERP", "status": "active", "domain": "erp.acme.example"},
        )
        Website.objects.get_or_create(
            client=client,
            domain="acme.example",
            defaults={"tech_stack": "Next.js · Django · PostgreSQL"},
        )
        ClientService.objects.get_or_create(
            client=client,
            type="Managed IT",
            defaults={"status": "active", "start_date": date(2025, 1, 1), "expiry_date": date(2026, 12, 31)},
        )
        SupportMessage.objects.get_or_create(
            client=client,
            subject="Welcome to the client portal",
            defaults={"message": "This is a sample support thread seeded for the demo."},
        )

        categories = {
            name: Category.objects.get_or_create(name=name)[0]
            for name in ["ERP Platforms", "Cloud & Infrastructure", "Cybersecurity", "Web & Apps"]
        }

        projects = [
            {
                "name": "AsuiteERP",
                "category": categories["ERP Platforms"],
                "description": "A modular ERP suite covering purchasing, CRM, manufacturing, finance and more.",
                "badge": "ERP System",
                "display_type": "ERP System",
                "project_link": "https://somsuite.tech/products/flowerp",
                "tags": ["ERP", "Finance", "Manufacturing"],
            },
            {
                "name": "Somsuite Cloud",
                "category": categories["Cloud & Infrastructure"],
                "description": "Managed cloud landing zones, migration and 24/7 monitoring.",
                "badge": "Cloud",
                "display_type": "Infrastructure",
                "tags": ["Azure", "AWS", "Migration"],
            },
            {
                "name": "SecureOps",
                "category": categories["Cybersecurity"],
                "description": "Security assessments, hardening and continuous compliance.",
                "badge": "Security",
                "display_type": "Security",
                "tags": ["SOC", "Compliance", "Pen Test"],
            },
            {
                "name": "Client Portal",
                "category": categories["Web & Apps"],
                "description": "A self-service portal for support, systems and subscriptions.",
                "badge": "Portal",
                "display_type": "Web App",
                "tags": ["Next.js", "Django"],
            },
        ]
        project_objs = {}
        for data in projects:
            obj, _ = Project.objects.get_or_create(
                name=data["name"],
                category=data["category"],
                # Demo records stay off the public portfolio.
                defaults={**data, "published": False, "featured": False},
            )
            project_objs[data["name"]] = obj

        Request.objects.get_or_create(
            name="Jordan Lee",
            service="Cloud Migration",
            project=project_objs["Somsuite Cloud"],
            defaults={
                "description": "We would like to migrate 40 workloads to Azure.",
                "email": "jordan@example.com",
                "company": "BrightWave Logistics",
            },
        )

        services = [
            {
                "service_code": "SVC-CLOUD",
                "name": "Cloud Migration",
                "tagline": "Move to the cloud with zero surprises.",
                "description": "Assessment, landing zone design and phased migration.",
                "typical_duration": "4–8 weeks",
                "starting_price": Decimal("7500.00"),
                "tags": ["Azure", "AWS", "Migration"],
                "sort_order": 1,
            },
            {
                "service_code": "SVC-MANAGED",
                "name": "Managed IT",
                "tagline": "Proactive support during agreed hours.",
                "description": "Monitoring, patching and helpdesk for your team.",
                "typical_duration": "Ongoing",
                "starting_price": Decimal("1500.00"),
                "tags": ["Helpdesk", "Monitoring"],
                "sort_order": 2,
            },
            {
                "service_code": "SVC-SECURITY",
                "name": "Cybersecurity Assessment",
                "tagline": "Find the gaps before attackers do.",
                "description": "Vulnerability scanning, pen testing and remediation plan.",
                "typical_duration": "2–3 weeks",
                "starting_price": Decimal("5000.00"),
                "tags": ["Security", "Compliance"],
                "sort_order": 3,
            },
        ]
        service_objs = {}
        for data in services:
            obj, _ = OfferedService.objects.get_or_create(
                service_code=data["service_code"], defaults=data
            )
            service_objs[data["service_code"]] = obj

        customers = [
            {
                "customer_code": "CUS-0001",
                "company_name": "Acme Manufacturing",
                "contact_name": "Dana Whitfield",
                "email": "dana@acme.example",
                "phone": "+1 (404) 555-0110",
                "industry": "Manufacturing",
                "billing_city": "Atlanta",
                "billing_state_province": "GA",
                "billing_country": "USA",
            },
            {
                "customer_code": "CUS-0002",
                "company_name": "BrightWave Logistics",
                "contact_name": "Jordan Lee",
                "email": "jordan@example.com",
                "industry": "Logistics",
                "status": "lead",
            },
        ]
        customer_objs = {}
        for data in customers:
            obj, _ = Customer.objects.get_or_create(
                customer_code=data["customer_code"], defaults=data
            )
            customer_objs[data["customer_code"]] = obj

        employees = [
            {
                "employee_code": "EMP-0001",
                "full_name": "Amina Yusuf",
                "email": "amina@somsuite.tech",
                "job_title": "Cloud Engineer",
                "department": "Engineering",
                "hire_date": date(2024, 3, 4),
                "status": "active",
            },
            {
                "employee_code": "EMP-0002",
                "full_name": "Daniel Ortiz",
                "email": "daniel@somsuite.tech",
                "job_title": "Security Analyst",
                "department": "Security",
                "hire_date": date(2023, 9, 18),
                "status": "active",
            },
        ]
        employee_objs = {}
        for data in employees:
            obj, _ = Employee.objects.get_or_create(
                employee_code=data["employee_code"], defaults=data
            )
            employee_objs[data["employee_code"]] = obj

        SalaryRecord.objects.get_or_create(
            employee=employee_objs["EMP-0001"],
            period="2026-11",
            defaults={"amount": Decimal("6200.00"), "currency": "USD", "paid": True},
        )

        if not Quotation.objects.filter(customer_name="Acme Manufacturing").exists():
            quotation = Quotation.objects.create(
                quote_number="QUO-2026-0001",
                customer_name="Acme Manufacturing",
                customer_email="dana@acme.example",
                customer_company="Acme Manufacturing",
                customer_address="100 Peachtree St, Atlanta, GA",
                tax_percent=Decimal("8.00"),
                valid_until=date(2026, 12, 31),
                status="sent",
                notes="Valid for 30 days.",
            )
            QuotationLine.objects.bulk_create(
                [
                    QuotationLine(
                        quotation=quotation,
                        description="Cloud migration assessment",
                        quantity=Decimal("1"),
                        unit_price=Decimal("3500.00"),
                        sort_order=0,
                    ),
                    QuotationLine(
                        quotation=quotation,
                        description="Managed IT onboarding",
                        quantity=Decimal("3"),
                        unit_price=Decimal("1200.00"),
                        sort_order=1,
                    ),
                ]
            )

        DigitalContract.objects.get_or_create(
            title="Managed Services Agreement — Acme Manufacturing",
            customer=customer_objs["CUS-0001"],
            contract_kind="customer",
            defaults={
                "party_name": "Acme Manufacturing",
                "party_email": "dana@acme.example",
                "content": (
                    "This Managed Services Agreement is entered into between Somsuite Technology "
                    "Solutions LLC and Acme Manufacturing.\n\n"
                    "1. Services. Somsuite will provide managed IT services during published business hours.\n"
                    "2. Term. The initial term is twelve (12) months and renews annually.\n"
                    "3. Fees. Fees are invoiced monthly as described in the accompanying quotation.\n"
                    "4. Confidentiality. Both parties will protect confidential information."
                ),
                "status": "sent",
                "ceo_name": "Somsuite CEO",
            },
        )

        self.stdout.write(self.style.SUCCESS("Demo data ready."))
        if created or created_client_user:
            self.stdout.write("  CMS login:    admin@somsuite.local / Admin@12345")
            self.stdout.write("  Client login: client@acme.example / Client@12345")
