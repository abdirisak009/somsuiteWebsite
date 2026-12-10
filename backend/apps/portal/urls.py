from django.urls import path

from apps.accounts.views import PortalLoginView, PortalMeView
from apps.portal import views

urlpatterns = [
    path("auth/login", PortalLoginView.as_view(), name="portal-login"),
    path("auth/me", PortalMeView.as_view(), name="portal-me"),
    path("me", PortalMeView.as_view(), name="portal-me-alias"),
    path("me/client-data", views.ClientDataView.as_view(), name="portal-client-data"),
    path("clients", views.ClientListCreateView.as_view(), name="portal-clients"),
    path("clients/<uuid:pk>", views.ClientDetailView.as_view(), name="portal-client-detail"),
    path("systems", views.SystemListCreateView.as_view(), name="portal-systems"),
    path("systems/<uuid:pk>", views.SystemDetailView.as_view(), name="portal-system-detail"),
    path("websites", views.WebsiteListCreateView.as_view(), name="portal-websites"),
    path("websites/<uuid:pk>", views.WebsiteDetailView.as_view(), name="portal-website-detail"),
    path("services", views.ServiceListCreateView.as_view(), name="portal-services"),
    path("services/<uuid:pk>", views.ServiceDetailView.as_view(), name="portal-service-detail"),
    path("support", views.SupportListCreateView.as_view(), name="portal-support"),
    path("support/<uuid:pk>", views.SupportDetailView.as_view(), name="portal-support-detail"),
    path("users", views.UserListCreateView.as_view(), name="portal-users"),
    path("users/<uuid:pk>", views.UserDetailView.as_view(), name="portal-user-detail"),
]
