import csv
from django.contrib import admin
from django.http import FileResponse, HttpResponse, HttpResponseForbidden
from django.urls import path, reverse
from django.utils.html import format_html
from .models import CareerApplication, ConsultationLead


@admin.register(ConsultationLead)
class ConsultationLeadAdmin(admin.ModelAdmin):
    list_display = ("reference_code", "full_name", "phone_normalized", "machine_type", "locale", "status", "created_at")
    list_filter = ("status", "locale", "created_at")
    search_fields = ("reference_code", "full_name", "phone_normalized", "machine_type")
    readonly_fields = ("reference_code", "full_name", "phone_normalized", "machine_type", "description", "locale", "source_url", "created_at", "updated_at")
    actions = ["export_leads_csv"]

    @admin.action(description="Export selected leads to CSV")
    def export_leads_csv(self, request, queryset):
        response = HttpResponse(content_type="text/csv; charset=utf-8-sig")
        response["Content-Disposition"] = 'attachment; filename="pakandishan-leads.csv"'
        writer = csv.writer(response)
        writer.writerow(["Reference", "Full Name", "Phone", "Machine", "Locale", "Status", "Created At", "Description"])
        for lead in queryset:
            writer.writerow([
                lead.reference_code,
                lead.full_name,
                lead.phone_normalized,
                lead.machine_type,
                lead.locale,
                lead.status,
                lead.created_at.isoformat(),
                lead.description,
            ])
        return response


@admin.register(CareerApplication)
class CareerApplicationAdmin(admin.ModelAdmin):
    list_display = ("reference_code", "full_name", "phone_normalized", "role_category", "status", "cv_download_link", "created_at")
    list_filter = ("status", "role_category", "created_at")
    search_fields = ("reference_code", "full_name", "phone_normalized", "role_category")
    readonly_fields = ("reference_code", "full_name", "phone_normalized", "role_category", "gender", "marital_status", "housing_status", "military_exemption", "experience_summary", "cv_download_link", "created_at", "updated_at")
    exclude = ("cv_file",)

    def get_urls(self):
        urls = super().get_urls()
        custom = [
            path(
                "<int:pk>/download-cv/",
                self.admin_site.admin_view(self.download_cv_view),
                name="leads_careerapplication_download_cv",
            ),
        ]
        return custom + urls

    def download_cv_view(self, request, pk: int):
        if not request.user.has_perm("leads.view_careerapplication"):
            return HttpResponseForbidden("Access denied.")
        app = self.get_object(request, str(pk))
        if not app or not app.cv_file:
            return HttpResponse(status=404)
        return FileResponse(
            app.cv_file.open("rb"),
            as_attachment=True,
            filename=f"{app.reference_code}-cv.{app.cv_file.name.split('.')[-1]}",
        )

    @admin.display(description="CV File")
    def cv_download_link(self, obj: CareerApplication) -> str:
        if not obj.pk or not obj.cv_file:
            return "-"
        url = reverse("admin:leads_careerapplication_download_cv", args=[obj.pk])
        return format_html('<a href="{}">Download CV</a>', url)
