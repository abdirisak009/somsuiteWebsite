from django.contrib import admin

from apps.portal.models import Client, ClientService, SupportMessage, System, Website


@admin.register(Client)
class ClientAdmin(admin.ModelAdmin):
    list_display = ("company_name", "contact_email", "phone", "created_at")
    search_fields = ("company_name", "contact_email")
    readonly_fields = ("id", "created_at", "updated_at")


@admin.register(System)
class SystemAdmin(admin.ModelAdmin):
    list_display = ("name", "client", "type", "status", "domain")
    list_filter = ("status", "type")
    search_fields = ("name", "client__company_name")
    autocomplete_fields = ("client",)


@admin.register(Website)
class WebsiteAdmin(admin.ModelAdmin):
    list_display = ("domain", "client", "tech_stack")
    search_fields = ("domain", "client__company_name")
    autocomplete_fields = ("client",)


@admin.register(ClientService)
class ClientServiceAdmin(admin.ModelAdmin):
    list_display = ("type", "client", "status", "start_date", "expiry_date")
    list_filter = ("status", "type")
    search_fields = ("type", "client__company_name")
    autocomplete_fields = ("client",)


@admin.register(SupportMessage)
class SupportMessageAdmin(admin.ModelAdmin):
    list_display = ("subject", "client", "created_at")
    search_fields = ("subject", "client__company_name")
    autocomplete_fields = ("client",)
