from __future__ import annotations

from rest_framework import serializers

from apps.accounts.models import User
from apps.common.serializers import CamelCaseMixin


class CmsUserSerializer(serializers.ModelSerializer):
    """Shape expected by the CMS dashboard (lower-case role)."""

    role = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ["id", "email", "name", "role"]

    def get_role(self, obj: User) -> str:
        return obj.role.lower()


class PortalUserSerializer(CamelCaseMixin, serializers.ModelSerializer):
    """Shape expected by the client portal (upper-case role + client block)."""

    client_id = serializers.UUIDField(read_only=True, allow_null=True)
    client = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ["id", "name", "email", "role", "client_id", "client", "created_at"]

    def get_client(self, obj: User):
        client = obj.client
        if client is None:
            return None
        return {
            "id": str(client.id),
            "companyName": client.company_name,
            "contactEmail": client.contact_email,
            "phone": client.phone,
        }


class AdminUserSerializer(CamelCaseMixin, serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=False, allow_blank=False)
    client_id = serializers.UUIDField(required=False, allow_null=True)
    client = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "name",
            "email",
            "role",
            "password",
            "client_id",
            "client",
            "created_at",
        ]

    def get_client(self, obj: User):
        client = obj.client
        if client is None:
            return None
        return {"id": str(client.id), "companyName": client.company_name}

    def validate_email(self, value: str) -> str:
        value = value.strip().lower()
        qs = User.objects.filter(email=value)
        if self.instance is not None:
            qs = qs.exclude(pk=self.instance.pk)
        if qs.exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return value

    def create(self, validated_data):
        password = validated_data.pop("password", None)
        if not password:
            raise serializers.ValidationError({"error": "A password is required."})
        user = User.objects.create_user(password=password, **validated_data)
        user.is_staff = user.role in {"ADMIN", "STAFF"}
        user.save(update_fields=["is_staff"])
        return user

    def update(self, instance, validated_data):
        password = validated_data.pop("password", None)
        for field, value in validated_data.items():
            setattr(instance, field, value)
        instance.is_staff = instance.role in {"ADMIN", "STAFF"}
        if password:
            instance.set_password(password)
        instance.save()
        return instance
