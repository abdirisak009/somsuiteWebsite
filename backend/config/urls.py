"""Root URL configuration.

The CMS API keeps the same paths the previous Go service exposed (``/auth``,
``/public``, ``/categories`` …) so the existing dashboard client works without
changes. The client portal lives under ``/api`` and the Django admin under
``/admin``.
"""

from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

from apps.cms.views import HealthView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("health/", HealthView.as_view(), name="health"),
    path("", include("apps.cms.urls")),
    path("api/", include("apps.portal.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
