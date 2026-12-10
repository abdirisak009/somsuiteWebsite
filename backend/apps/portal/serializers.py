from __future__ import annotations

from rest_framework import serializers

from apps.common.serializers import CamelCaseMixin
from apps.portal.models import Client, ClientService, SupportMessage, System, Website


class ClientBriefSerializer(CamelCaseMixin, serializers.ModelSerializer):
    class Meta:
        model = Client
        fields = ["id", "company_name"]


class ClientSerializer(CamelCaseMixin, serializers.ModelSerializer):
    class Meta:
        model = Client
        fields = ["id", "company_name", "contact_email", "phone", "created_at", "updated_at"]
        read_only_fields = ["id", "created_at", "updated_at"]


class SystemSerializer(CamelCaseMixin, serializers.ModelSerializer):
    client = ClientBriefSerializer(read_only=True)
    client_id = serializers.PrimaryKeyRelatedField(
        source="client", queryset=Client.objects.all(), required=False
    )

    class Meta:
        model = System
        fields = [
            "id",
            "name",
            "type",
            "status",
            "domain",
            "notes",
            "client_id",
            "client",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]


class WebsiteSerializer(CamelCaseMixin, serializers.ModelSerializer):
    client = ClientBriefSerializer(read_only=True)
    client_id = serializers.PrimaryKeyRelatedField(
        source="client", queryset=Client.objects.all(), required=False
    )

    class Meta:
        model = Website
        fields = ["id", "domain", "tech_stack", "client_id", "client", "created_at", "updated_at"]
        read_only_fields = ["id", "created_at", "updated_at"]


class ServiceSerializer(CamelCaseMixin, serializers.ModelSerializer):
    client = ClientBriefSerializer(read_only=True)
    client_id = serializers.PrimaryKeyRelatedField(
        source="client", queryset=Client.objects.all(), required=False
    )

    class Meta:
        model = ClientService
        fields = [
            "id",
            "type",
            "status",
            "start_date",
            "expiry_date",
            "client_id",
            "client",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]


class SupportMessageSerializer(CamelCaseMixin, serializers.ModelSerializer):
    client = ClientBriefSerializer(read_only=True)
    client_id = serializers.PrimaryKeyRelatedField(
        source="client",
        queryset=Client.objects.all(),
        required=False,
    )

    class Meta:
        model = SupportMessage
        fields = ["id", "subject", "message", "client_id", "client", "created_at"]
        read_only_fields = ["id", "created_at"]


class ClientDetailSerializer(ClientSerializer):
    systems = SystemSerializer(many=True, read_only=True)
    websites = WebsiteSerializer(many=True, read_only=True)
    services = ServiceSerializer(many=True, read_only=True)
    support_messages = SupportMessageSerializer(many=True, read_only=True)

    class Meta(ClientSerializer.Meta):
        fields = ClientSerializer.Meta.fields + [
            "systems",
            "websites",
            "services",
            "support_messages",
        ]
