from django.http import HttpRequest
from ninja import File, Form, Router, UploadedFile
from apps.core.localization import normalize_and_validate_phone, normalize_locale
from apps.core.ratelimit import is_rate_limited
from apps.core.security import InvalidFileUploadError, validate_cv_upload
from .models import CareerApplication, ConsultationLead
from .schemas import ConsultationIn, ErrorOut, SubmissionOut
from .tasks import notify_new_career_application, notify_new_consultation_lead

router = Router(tags=["Leads & Careers"])


@router.post(
    "/consultations",
    response={201: SubmissionOut, 400: ErrorOut, 429: ErrorOut},
)
def submit_consultation(request: HttpRequest, payload: ConsultationIn):
    if is_rate_limited(request, scope="consultations", limit=10, window_seconds=60):
        return 429, {"detail": "Too many requests. Please wait a minute and try again.", "errors": {}}

    # Silent honeypot trap for bots
    if payload.website.strip():
        return 201, {
            "id": 0,
            "reference_code": "PA-ACCEPTED",
            "received_at": "",
        }

    errors: dict[str, str] = {}
    full_name = payload.full_name.strip()
    if len(full_name) < 3:
        errors["fullName"] = "Full name must be at least 3 characters."

    normalized_phone = normalize_and_validate_phone(payload.phone)
    if not normalized_phone:
        errors["phone"] = "Invalid phone number."

    machine_type = payload.machine_type.strip()
    if not machine_type:
        errors["machineType"] = "Please select a machine or production line."

    description = payload.description.strip()
    if description and len(description) < 8:
        errors["description"] = "Description must be at least 8 characters if provided."

    if errors:
        return 400, {"detail": "Validation failed.", "errors": errors}

    lead = ConsultationLead.objects.create(
        full_name=full_name,
        phone_normalized=normalized_phone,
        machine_type=machine_type,
        description=description,
        locale=normalize_locale(payload.locale),
        source_url=payload.source_url[:500],
    )
    notify_new_consultation_lead.delay(lead.id)

    return 201, {
        "id": lead.id,
        "reference_code": lead.reference_code,
        "received_at": lead.created_at.isoformat(),
    }


@router.post(
    "/careers",
    response={201: SubmissionOut, 400: ErrorOut, 429: ErrorOut},
)
def submit_career_application(
    request: HttpRequest,
    full_name: str = Form(...),
    phone: str = Form(...),
    role_category: str = Form(...),
    gender: str = Form(""),
    marital_status: str = Form(""),
    housing_status: str = Form(""),
    military_exemption: str = Form(""),
    experience_summary: str = Form(""),
    cv_file: UploadedFile = File(...),
):
    if is_rate_limited(request, scope="careers", limit=5, window_seconds=300):
        return 429, {"detail": "Too many applications submitted. Please try later.", "errors": {}}

    errors: dict[str, str] = {}
    name_clean = full_name.strip()
    if len(name_clean) < 3:
        errors["fullName"] = "Full name must be at least 3 characters."

    phone_norm = normalize_and_validate_phone(phone)
    if not phone_norm:
        errors["phone"] = "Invalid phone number."

    role_clean = role_category.strip()
    if not role_clean:
        errors["roleCategory"] = "Role category is required."

    safe_key = ""
    try:
        safe_key = validate_cv_upload(cv_file)
    except InvalidFileUploadError as exc:
        errors["cvFile"] = str(exc)

    if errors:
        return 400, {"detail": "Validation failed.", "errors": errors}

    cv_file.name = safe_key.split("/")[-1]
    app = CareerApplication.objects.create(
        full_name=name_clean,
        phone_normalized=phone_norm,
        role_category=role_clean,
        gender=gender.strip()[:32],
        marital_status=marital_status.strip()[:32],
        housing_status=housing_status.strip()[:32],
        military_exemption=military_exemption.strip()[:32],
        experience_summary=experience_summary.strip(),
        cv_file=cv_file,
    )
    notify_new_career_application.delay(app.id)

    return 201, {
        "id": app.id,
        "reference_code": app.reference_code,
        "received_at": app.created_at.isoformat(),
    }
