from django.contrib import admin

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


class QuotationLineInline(admin.TabularInline):
    model = QuotationLine
    extra = 0


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "created_at")
    search_fields = ("name",)
    readonly_fields = ("id", "created_at", "updated_at")


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "badge", "display_type", "created_at")
    list_filter = ("category",)
    search_fields = ("name", "description", "tags")
    autocomplete_fields = ("category",)
    readonly_fields = ("id", "created_at", "updated_at")


@admin.register(Request)
class RequestAdmin(admin.ModelAdmin):
    list_display = ("name", "service", "project", "email", "company", "created_at")
    list_filter = ("service", "project")
    search_fields = ("name", "email", "company", "description")
    readonly_fields = ("id", "created_at", "updated_at")


@admin.register(Employee)
class EmployeeAdmin(admin.ModelAdmin):
    list_display = ("full_name", "employee_code", "job_title", "department", "status")
    list_filter = ("status", "department")
    search_fields = ("full_name", "employee_code", "email")
    readonly_fields = ("id", "created_at", "updated_at")


@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    list_display = ("customer_code", "company_name", "contact_name", "email", "status")
    list_filter = ("status", "customer_type", "industry")
    search_fields = ("customer_code", "company_name", "contact_name", "email")
    readonly_fields = ("id", "created_at", "updated_at")


@admin.register(OfferedService)
class OfferedServiceAdmin(admin.ModelAdmin):
    list_display = ("service_code", "name", "status", "starting_price", "sort_order")
    list_filter = ("status", "currency")
    search_fields = ("service_code", "name", "tags")
    readonly_fields = ("id", "created_at", "updated_at")


@admin.register(DigitalContract)
class DigitalContractAdmin(admin.ModelAdmin):
    list_display = ("title", "contract_kind", "party_name", "status", "signed_at", "created_at")
    list_filter = ("contract_kind", "status")
    search_fields = ("title", "party_name", "party_email", "share_token")
    readonly_fields = ("id", "share_token", "created_at", "updated_at")


@admin.register(SalaryRecord)
class SalaryRecordAdmin(admin.ModelAdmin):
    list_display = ("employee", "period", "amount", "currency", "paid")
    list_filter = ("paid", "currency", "period")
    search_fields = ("employee__full_name", "period")
    readonly_fields = ("id", "created_at", "updated_at")


@admin.register(Quotation)
class QuotationAdmin(admin.ModelAdmin):
    list_display = ("quote_number", "customer_name", "customer_company", "status", "total", "created_at")
    list_filter = ("status",)
    search_fields = ("quote_number", "customer_name", "customer_company", "customer_email")
    readonly_fields = ("id", "quote_number", "created_at", "updated_at")
    inlines = [QuotationLineInline]
