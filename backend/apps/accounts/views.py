from __future__ import annotations

from django.contrib.auth import authenticate
from rest_framework import status
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken

from apps.accounts.models import User
from apps.accounts.serializers import CmsUserSerializer, PortalUserSerializer
from apps.common.permissions import IsAdminOrStaff, is_admin_or_staff


def _issue_token(user: User) -> str:
    return str(RefreshToken.for_user(user).access_token)


def _login(request, *, serializer_class, staff_only=False):
    email = str(request.data.get("email", "")).strip().lower()
    password = str(request.data.get("password", ""))
    if not email or not password:
        raise ValidationError({"error": "Email and password are required."})

    user = authenticate(request=request, username=email, password=password)
    if user is None or not user.is_active:
        return Response(
            {"error": "Invalid email or password."},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    if staff_only and not is_admin_or_staff(user):
        return Response(
            {"error": "This account does not have access to the dashboard."},
            status=status.HTTP_403_FORBIDDEN,
        )

    return Response(
        {
            "token": _issue_token(user),
            "user": serializer_class(user).data,
        },
        status=status.HTTP_200_OK,
    )


class CmsAuthStatusView(APIView):
    """Public probe used by the dashboard login screen."""

    authentication_classes: list = []
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({"cmsAuthEnabled": True})


class CmsLoginView(APIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]

    def post(self, request):
        return _login(request, serializer_class=CmsUserSerializer, staff_only=True)


class CmsMeView(APIView):
    permission_classes = [IsAuthenticated, IsAdminOrStaff]

    def get(self, request):
        return Response(CmsUserSerializer(request.user).data)


class PortalLoginView(APIView):
    authentication_classes: list = []
    permission_classes = [AllowAny]

    def post(self, request):
        return _login(request, serializer_class=PortalUserSerializer)


class PortalMeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(PortalUserSerializer(request.user).data)
