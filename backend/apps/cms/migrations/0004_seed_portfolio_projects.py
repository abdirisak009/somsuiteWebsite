"""Seed the public portfolio with the projects the site used to hard-code.

Runs only when there are no projects yet, so existing data is never touched.
After this, projects are managed from the dashboard (Projects).
"""

from django.db import migrations

PORTFOLIO = [
    {
        "name": "AsuiteERP",
        "badge": "ERP Platform",
        "project_link": "/products/flowerp",
        "description": "All-in-one ERP for finance, inventory, CRM, manufacturing, and operations.",
        "tags": ["Finance", "Inventory", "CRM", "POS"],
        "accent_color": "#78d655",
        "details": [{"label": "Website", "value": "somsuite.tech"}],
    },
    {
        "name": "Baraarug Consulting",
        "badge": "Consulting & Web",
        "project_link": "https://bcf.so/",
        "description": "Corporate platform for policy, audit, training, and business development in Somalia.",
        "tags": ["Services", "Training", "Publications"],
        "accent_color": "#34d399",
        "details": [{"label": "Website", "value": "bcf.so"}],
    },
    {
        "name": "SkillSo",
        "badge": "E-Learning & Web3",
        "project_link": "https://skillso.so/",
        "description": "Enterprise learning platform with courses, crypto insights, and AI tools.",
        "tags": ["Courses", "Crypto", "Community"],
        "accent_color": "#a78bfa",
        "details": [{"label": "Website", "value": "skillso.so"}],
    },
    {
        "name": "Yahan Institute",
        "badge": "Education Platform",
        "project_link": "https://yahan.so/",
        "description": "Economics, business, finance, and research programmes with certificates.",
        "tags": ["Economics", "Finance", "Research"],
        "accent_color": "#60a5fa",
        "details": [{"label": "Website", "value": "yahan.so"}],
    },
    {
        "name": "SIU Alumni Association",
        "badge": "University & Community",
        "project_link": "https://alumni.siu.edu.so/",
        "description": "Alumni network portal for events, engagement, and university community.",
        "tags": ["Events", "Network", "Members"],
        "accent_color": "#38bdf8",
        "details": [{"label": "Website", "value": "alumni.siu.edu.so"}],
    },
    {
        "name": "SIU Innovation Center",
        "badge": "Innovation Hub",
        "project_link": "https://innovation.siu.edu.so/",
        "description": "Innovation & skills center for programs, mentorship, and entrepreneurship.",
        "tags": ["Workshops", "Startups", "SIU"],
        "accent_color": "#fb923c",
        "details": [{"label": "Website", "value": "innovation.siu.edu.so"}],
    },
    {
        "name": "Portal Engineering",
        "badge": "Engineering & Construction",
        "project_link": "https://portalengineering.so/",
        "description": "Engineering and construction consulting for buildings, roads, and civil works.",
        "tags": ["Structural", "Civil", "MEP"],
        "accent_color": "#fbbf24",
        "details": [{"label": "Website", "value": "portalengineering.so"}],
    },
]


def seed(apps, schema_editor):
    Project = apps.get_model("cms", "Project")
    if Project.objects.exists():
        return
    for order, data in enumerate(PORTFOLIO):
        Project.objects.create(sort_order=order, featured=True, published=True, **data)


class Migration(migrations.Migration):
    dependencies = [("cms", "0003_project_portfolio_details")]
    operations = [migrations.RunPython(seed, migrations.RunPython.noop)]
