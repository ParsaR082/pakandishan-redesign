from ninja import Schema


class ConsultationIn(Schema):
    full_name: str
    phone: str
    machine_type: str
    description: str = ""
    locale: str = "fa"
    source_url: str = ""
    website: str = ""  # Honeypot anti-bot field


class SubmissionOut(Schema):
    id: int
    reference_code: str
    received_at: str


class ErrorOut(Schema):
    detail: str
    errors: dict[str, str] = {}
