from __future__ import annotations

from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.exceptions import PermissionDenied, ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.models import User
from apps.accounts.serializers import AdminUserSerializer, PortalUserSerializer
from apps.common.permissions import IsAdmin, IsAdminOrStaff
from apps.portal.models import Client, ClientService, SupportMessage, System, Website
from apps.portal.serializers import (
    ClientDetailSerializer,
    ClientSerializer,
    ServiceSerializer,
    SupportMessageSerializer,
    SystemSerializer,
    WebsiteSerializer,
)


def _is_manager(user: User) -> bool:
    return bool(
        user
        and user.is_authenticated
        and (user.role in {"ADMIN", "STAFF"} or user.is_staff or user.is_superuser)
    )


def _client_id_param(request):
    raw = request.query_params.get("clientId") or request.query_params.get("client_id")
    return str(raw).strip() if raw else ""


def _scoped_queryset(request, queryset):
    """Limit client users to their own client's records."""
    if _is_manager(request.user):
        client_id = _client_id_param(request)
        return queryset.filter(client_id=client_id) if client_id else queryset
    if request.user.role == "CLIENT" and request.user.client_id:
        return queryset.filter(client_id=request.user.client_id)
    return queryset.none()


def _resolve_client(request, *, required: bool = True):
    data = request.data
    client_id = data.get("clientId") or data.get("client_id")
    if _is_manager(request.user):
        if client_id:
            return get_object_or_404(Client, pk=client_id)
        if required:
            raise ValidationError({"error": "clientId is required."})
        return None
    # Clients can only write to their own company.
    if request.user.role == "CLIENT" and request.user.client_id:
        return request.user.client
    raise PermissionDenied("You cannot manage this resource.")


class ClientDataView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        client = request.user.client
        if client is None:
            return Response(
                {"error": "This account is not linked to a client."},
                status=status.HTTP_404_NOT_FOUND,
            )
        return Response(
            {
                "client": ClientSerializer(client).data,
                "systems": SystemSerializer(client.systems.all(), many=True).data,
                "websites": WebsiteSerializer(client.websites.all(), many=True).data,
                "services": ServiceSerializer(client.services.all(), many=True).data,
                "supportMessages": SupportMessageSerializer(
                    client.support_messages.all(), many=True
                ).data,
            }
        )


class ClientListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if not _is_manager(request.user):
            if request.user.client_id:
                clients = Client.objects.filter(pk=request.user.client_id)
            else:
                clients = Client.objects.none()
        else:
            clients = Client.objects.all()
        return Response(ClientSerializer(clients, many=True).data)

    def post(self, request):
        if not _is_manager(request.user):
            raise PermissionDenied("Only admins and staff can create clients.")
        serializer = ClientSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class ClientDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def _get(self, request, pk):
        client = get_object_or_404(Client, pk=pk)
        if not _is_manager(request.user) and request.user.client_id != client.id:
            raise PermissionDenied("You cannot access this client.")
        return client

    def get(self, request, pk):
        client = self._get(request, pk)
        return Response(ClientDetailSerializer(client).data)

    def patch(self, request, pk):
        if not _is_manager(request.user):
            raise PermissionDenied("Only admins and staff can update clients.")
        client = get_object_or_404(Client, pk=pk)
        serializer = ClientSerializer(client, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def delete(self, request, pk):
        if not _is_manager(request.user):
            raise PermissionDenied("Only admins and staff can delete clients.")
        client = get_object_or_404(Client, pk=pk)
        client.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class SystemListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        qs = _scoped_queryset(request, System.objects.select_related("client"))
        return Response(SystemSerializer(qs, many=True).data)

    def post(self, request):
        client = _resolve_client(request)
        serializer = SystemSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(client=client)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class SystemDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        system = get_object_or_404(System, pk=pk)
        if not _is_manager(request.user) and request.user.client_id != system.client_id:
            raise PermissionDenied("You cannot update this system.")
        serializer = SystemSerializer(system, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def delete(self, request, pk):
        if not _is_manager(request.user):
            raise PermissionDenied("Only admins and staff can delete systems.")
        system = get_object_or_404(System, pk=pk)
        system.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class WebsiteListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        qs = _scoped_queryset(request, Website.objects.select_related("client"))
        return Response(WebsiteSerializer(qs, many=True).data)

    def post(self, request):
        client = _resolve_client(request)
        serializer = WebsiteSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(client=client)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class WebsiteDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        website = get_object_or_404(Website, pk=pk)
        if not _is_manager(request.user) and request.user.client_id != website.client_id:
            raise PermissionDenied("You cannot update this website.")
        serializer = WebsiteSerializer(website, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def delete(self, request, pk):
        if not _is_manager(request.user):
            raise PermissionDenied("Only admins and staff can delete websites.")
        website = get_object_or_404(Website, pk=pk)
        website.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class ServiceListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        qs = _scoped_queryset(request, ClientService.objects.select_related("client"))
        return Response(ServiceSerializer(qs, many=True).data)

    def post(self, request):
        client = _resolve_client(request)
        serializer = ServiceSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(client=client)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class ServiceDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        service = get_object_or_404(ClientService, pk=pk)
        if not _is_manager(request.user) and request.user.client_id != service.client_id:
            raise PermissionDenied("You cannot update this service.")
        serializer = ServiceSerializer(service, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def delete(self, request, pk):
        if not _is_manager(request.user):
            raise PermissionDenied("Only admins and staff can delete services.")
        service = get_object_or_404(ClientService, pk=pk)
        service.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class SupportListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        qs = _scoped_queryset(request, SupportMessage.objects.select_related("client"))
        return Response(SupportMessageSerializer(qs, many=True).data)

    def post(self, request):
        client = _resolve_client(request)
        serializer = SupportMessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(client=client)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class SupportDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        if not _is_manager(request.user):
            raise PermissionDenied("Only admins and staff can delete support messages.")
        message = get_object_or_404(SupportMessage, pk=pk)
        message.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class UserListCreateView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def get(self, request):
        users = User.objects.select_related("client").all()
        return Response(AdminUserSerializer(users, many=True).data)

    def post(self, request):
        serializer = AdminUserSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class UserDetailView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def patch(self, request, pk):
        user = get_object_or_404(User, pk=pk)
        serializer = AdminUserSerializer(user, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def delete(self, request, pk):
        user = get_object_or_404(User, pk=pk)
        if user == request.user:
            raise ValidationError({"error": "You cannot delete your own account."})
        user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class MeSummaryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(PortalUserSerializer(request.user).data)
