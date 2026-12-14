import os
import uuid
from django.core.files.uploadedfile import UploadedFile

MAX_CV_SIZE_BYTES = 5 * 1024 * 1024  # 5 MB
ALLOWED_CV_EXTENSIONS = {".pdf", ".docx"}

# Magic bytes: PDF starts with %PDF-, DOCX is a ZIP container starting with PK\x03\x04
PDF_MAGIC = b"%PDF-"
ZIP_MAGIC = b"PK\x03\x04"


class InvalidFileUploadError(ValueError):
    pass


def validate_cv_upload(uploaded_file: UploadedFile) -> str:
    if not uploaded_file:
        raise InvalidFileUploadError("CV file is required.")

    if uploaded_file.size > MAX_CV_SIZE_BYTES:
        raise InvalidFileUploadError("CV file exceeds the 5 MB size limit.")

    _, ext = os.path.splitext(uploaded_file.name or "")
    ext = ext.lower()
    if ext not in ALLOWED_CV_EXTENSIONS:
        raise InvalidFileUploadError("Only PDF and DOCX files are allowed.")

    head = uploaded_file.read(8)
    uploaded_file.seek(0)

    if ext == ".pdf" and not head.startswith(PDF_MAGIC):
        raise InvalidFileUploadError("File content does not match a valid PDF document.")
    if ext == ".docx" and not head.startswith(ZIP_MAGIC):
        raise InvalidFileUploadError("File content does not match a valid DOCX archive.")

    return f"cvs/{uuid.uuid4().hex}{ext}"
