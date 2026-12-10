from django.urls import path

from apps.accounts.views import CmsAuthStatusView, CmsLoginView, CmsMeView
from apps.cms import views

urlpatterns = [
    # Auth
    path("auth/status", CmsAuthStatusView.as_view(), name="cms-auth-status"),
    path("auth/login", CmsLoginView.as_view(), name="cms-auth-login"),
    path("auth/me", CmsMeView.as_view(), name="cms-auth-me"),
    # Uploads
    path("uploads", views.UploadView.as_view(), name="cms-upload"),
    # Categories
    path("categories", views.CategoryListCreateView.as_view(), name="cms-categories"),
    path("categories/<uuid:pk>", views.CategoryDetailView.as_view(), name="cms-category-detail"),
    # Projects
    path("projects", views.ProjectListCreateView.as_view(), name="cms-projects"),
    path("projects/<uuid:pk>", views.ProjectDetailView.as_view(), name="cms-project-detail"),
    # Requests
    path("requests", views.RequestListCreateView.as_view(), name="cms-requests"),
    path("requests/<uuid:pk>", views.RequestDetailView.as_view(), name="cms-request-detail"),
    # Employees
    path("employees", views.EmployeeListCreateView.as_view(), name="cms-employees"),
    path("employees/<uuid:pk>", views.EmployeeDetailView.as_view(), name="cms-employee-detail"),
    # Customers
    path("customers", views.CustomerListCreateView.as_view(), name="cms-customers"),
    path("customers/<uuid:pk>", views.CustomerDetailView.as_view(), name="cms-customer-detail"),
    # Offered services
    path(
        "offered-services",
        views.OfferedServiceListCreateView.as_view(),
        name="cms-offered-services",
    ),
    path(
        "offered-services/<uuid:pk>",
        views.OfferedServiceDetailView.as_view(),
        name="cms-offered-service-detail",
    ),
    # Digital contracts
    path(
        "digital-contracts",
        views.DigitalContractListCreateView.as_view(),
        name="cms-digital-contracts",
    ),
    path(
        "digital-contracts/<uuid:pk>",
        views.DigitalContractDetailView.as_view(),
        name="cms-digital-contract-detail",
    ),
    path(
        "digital-contracts/<uuid:pk>/pdf",
        views.DigitalContractPdfView.as_view(),
        name="cms-digital-contract-pdf",
    ),
    # Salaries
    path("salaries", views.SalaryListCreateView.as_view(), name="cms-salaries"),
    path("salaries/<uuid:pk>", views.SalaryDetailView.as_view(), name="cms-salary-detail"),
    # Quotations
    path("quotations", views.QuotationListCreateView.as_view(), name="cms-quotations"),
    path("quotations/<uuid:pk>", views.QuotationDetailView.as_view(), name="cms-quotation-detail"),
    path(
        "quotations/<uuid:pk>/pdf",
        views.QuotationPdfView.as_view(),
        name="cms-quotation-pdf",
    ),
    path(
        "site-content/<slug:key>",
        views.SiteContentDetailView.as_view(),
        name="cms-site-content-detail",
    ),
    # Public (marketing site)
    path(
        "public/site-content",
        views.PublicSiteContentListView.as_view(),
        name="cms-public-site-content",
    ),
    path(
        "public/categories",
        views.PublicCategoryListView.as_view(),
        name="cms-public-categories",
    ),
    path(
        "public/projects",
        views.PublicProjectListView.as_view(),
        name="cms-public-projects",
    ),
    path(
        "public/projects/<uuid:pk>",
        views.PublicProjectDetailView.as_view(),
        name="cms-public-project-detail",
    ),
    path(
        "public/requests",
        views.PublicRequestCreateView.as_view(),
        name="cms-public-requests",
    ),
    path(
        "public/contracts/<str:token>",
        views.PublicContractView.as_view(),
        name="cms-public-contract",
    ),
    path(
        "public/contracts/<str:token>/sign",
        views.PublicContractSignView.as_view(),
        name="cms-public-contract-sign",
    ),
    path(
        "public/files/<path:key>",
        views.ServeFileView.as_view(),
        name="cms-public-file",
    ),
]
