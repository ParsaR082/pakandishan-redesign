import json
import urllib.request
from celery import shared_task
from django.conf import settings
from django.core.mail import send_mail


@shared_task(bind=True, max_retries=3, default_retry_delay=30)
def notify_new_consultation_lead(self, lead_id: int) -> str:
    from .models import ConsultationLead

    lead = ConsultationLead.objects.filter(id=lead_id).first()
    if not lead:
        return "missing"

    subject = f"[Pakandishan Lead] {lead.reference_code} — {lead.machine_type}"
    body = (
        f"Reference: {lead.reference_code}\n"
        f"Name: {lead.full_name}\n"
        f"Phone: {lead.phone_normalized}\n"
        f"Machine: {lead.machine_type}\n"
        f"Locale: {lead.locale}\n"
        f"Description: {lead.description or '-'}\n"
        f"Source: {lead.source_url or '-'}\n"
    )
    send_mail(
        subject=subject,
        message=body,
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[settings.SALES_NOTIFY_EMAIL],
        fail_silently=True,
    )

    if settings.CRM_WEBHOOK_URL:
        try:
            payload = json.dumps(
                {
                    "reference_code": lead.reference_code,
                    "full_name": lead.full_name,
                    "phone": lead.phone_normalized,
                    "machine_type": lead.machine_type,
                    "locale": lead.locale,
                }
            ).encode("utf-8")
            req = urllib.request.Request(
                settings.CRM_WEBHOOK_URL,
                data=payload,
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            urllib.request.urlopen(req, timeout=5)
        except Exception as exc:
            raise self.retry(exc=exc)

    return "notified"


@shared_task(bind=True, max_retries=3, default_retry_delay=30)
def notify_new_career_application(self, app_id: int) -> str:
    from .models import CareerApplication

    app = CareerApplication.objects.filter(id=app_id).first()
    if not app:
        return "missing"

    subject = f"[Pakandishan HR] {app.reference_code} — {app.role_category}"
    body = (
        f"Reference: {app.reference_code}\n"
        f"Applicant: {app.full_name}\n"
        f"Phone: {app.phone_normalized}\n"
        f"Role: {app.role_category}\n"
    )
    send_mail(
        subject=subject,
        message=body,
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[settings.HR_NOTIFY_EMAIL],
        fail_silently=True,
    )
    return "notified"
